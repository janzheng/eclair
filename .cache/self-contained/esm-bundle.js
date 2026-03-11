function f(t, n) {
    if (t instanceof Date || (t = new Date(+t)), isNaN(t)) return typeof n == "function" ? n(t) : n;
    let s = t.getUTCHours(), u = t.getUTCMinutes(), r = t.getUTCSeconds(), e = t.getUTCMilliseconds();
    return `${$(t.getUTCFullYear(), 4)}-${o(t.getUTCMonth() + 1, 2)}-${o(t.getUTCDate(), 2)}${s || u || r || e ? `T${o(s, 2)}:${o(u, 2)}${r || e ? `:${o(r, 2)}${e ? `.${o(e, 3)}` : ""}` : ""}Z` : ""}`;
}
function $(t) {
    return t < 0 ? `-${o(-t, 6)}` : t > 9999 ? `+${o(t, 6)}` : o(t, 4);
}
function o(t, n) {
    return `${t}`.padStart(n, "0");
}
function b(e, t, n) {
    n = n || {};
    var r = e.ownerDocument, o = r.defaultView.CustomEvent;
    typeof o == "function" ? o = new o(t, {
        detail: n
    }) : (o = r.createEvent("Event"), o.initEvent(t, !1, !1), o.detail = n), e.dispatchEvent(o);
}
function L(e) {
    return Array.isArray(e) || e instanceof Int8Array || e instanceof Int16Array || e instanceof Int32Array || e instanceof Uint8Array || e instanceof Uint8ClampedArray || e instanceof Uint16Array || e instanceof Uint32Array || e instanceof Float32Array || e instanceof Float64Array;
}
function k(e) {
    return e === (e | 0) + "";
}
function p(e) {
    let t = document.createElement("span");
    return t.className = "observablehq--cellname", t.textContent = `${e} = `, t;
}
var X = Symbol.prototype.toString;
function h(e) {
    return X.call(e);
}
var { getOwnPropertySymbols: Q, prototype: { hasOwnProperty: Z } } = Object, { toStringTag: j } = Symbol, O = {}, x = Q;
function g(e, t) {
    return Z.call(e, t);
}
function v(e) {
    return e[j] || e.constructor && e.constructor.name || "Object";
}
function m(e, t) {
    try {
        let n = e[t];
        return n && n.constructor, n;
    } catch  {
        return O;
    }
}
var ee = [
    {
        symbol: "@@__IMMUTABLE_INDEXED__@@",
        name: "Indexed",
        modifier: !0
    },
    {
        symbol: "@@__IMMUTABLE_KEYED__@@",
        name: "Keyed",
        modifier: !0
    },
    {
        symbol: "@@__IMMUTABLE_LIST__@@",
        name: "List",
        arrayish: !0
    },
    {
        symbol: "@@__IMMUTABLE_MAP__@@",
        name: "Map"
    },
    {
        symbol: "@@__IMMUTABLE_ORDERED__@@",
        name: "Ordered",
        modifier: !0,
        prefix: !0
    },
    {
        symbol: "@@__IMMUTABLE_RECORD__@@",
        name: "Record"
    },
    {
        symbol: "@@__IMMUTABLE_SET__@@",
        name: "Set",
        arrayish: !0,
        setish: !0
    },
    {
        symbol: "@@__IMMUTABLE_STACK__@@",
        name: "Stack",
        arrayish: !0
    }
];
function $1(e) {
    try {
        let t = ee.filter(({ symbol: i })=>e[i] === !0);
        if (!t.length) return;
        let n = t.find((i)=>!i.modifier), r = n.name === "Map" && t.find((i)=>i.modifier && i.prefix), o = t.some((i)=>i.arrayish), a = t.some((i)=>i.setish);
        return {
            name: `${r ? r.name : ""}${n.name}`,
            symbols: t,
            arrayish: o && !a,
            setish: a
        };
    } catch  {
        return null;
    }
}
var { getPrototypeOf: D, getOwnPropertyDescriptors: te } = Object, Y = D({});
function S(e, t, n, r) {
    let o = L(e), a, i, l, f;
    e instanceof Map ? e instanceof e.constructor ? (a = `Map(${e.size})`, i = ne) : (a = "Map()", i = _) : e instanceof Set ? e instanceof e.constructor ? (a = `Set(${e.size})`, i = re) : (a = "Set()", i = _) : o ? (a = `${e.constructor.name}(${e.length})`, i = ie) : (f = $1(e)) ? (a = `Immutable.${f.name}${f.name === "Record" ? "" : `(${e.size})`}`, o = f.arrayish, i = f.arrayish ? se : f.setish ? oe : ce) : r ? (a = v(e), i = ae) : (a = v(e), i = _);
    let s = document.createElement("span");
    s.className = "observablehq--expanded", n && s.appendChild(p(n));
    let u = s.appendChild(document.createElement("a"));
    u.innerHTML = `<svg width=8 height=8 class='observablehq--caret'>
    <path d='M4 7L0 1h8z' fill='currentColor' />
  </svg>`, u.appendChild(document.createTextNode(`${a}${o ? " [" : " {"}`)), u.addEventListener("mouseup", function(c) {
        c.stopPropagation(), C(s, N(e, null, n, r));
    }), i = i(e);
    for(let c = 0; !(l = i.next()).done && c < 20; ++c)s.appendChild(l.value);
    if (!l.done) {
        let c = s.appendChild(document.createElement("a"));
        c.className = "observablehq--field", c.style.display = "block", c.appendChild(document.createTextNode("  \u2026 more")), c.addEventListener("mouseup", function(E) {
            E.stopPropagation(), s.insertBefore(l.value, s.lastChild.previousSibling);
            for(let A = 0; !(l = i.next()).done && A < 19; ++A)s.insertBefore(l.value, s.lastChild.previousSibling);
            l.done && s.removeChild(s.lastChild.previousSibling), b(s, "load");
        });
    }
    return s.appendChild(document.createTextNode(o ? "]" : "}")), s;
}
function* ne(e) {
    for (let [t, n] of e)yield le(t, n);
    yield* _(e);
}
function* re(e) {
    for (let t of e)yield G(t);
    yield* _(e);
}
function* oe(e) {
    for (let t of e)yield G(t);
}
function* ie(e) {
    for(let t = 0, n = e.length; t < n; ++t)t in e && (yield y(t, m(e, t), "observablehq--index"));
    for(let t in e)!k(t) && g(e, t) && (yield y(t, m(e, t), "observablehq--key"));
    for (let t of x(e))yield y(h(t), m(e, t), "observablehq--symbol");
}
function* se(e) {
    let t = 0;
    for(let n = e.size; t < n; ++t)yield y(t, e.get(t), !0);
}
function* ae(e) {
    for(let n in te(e))yield y(n, m(e, n), "observablehq--key");
    for (let n of x(e))yield y(h(n), m(e, n), "observablehq--symbol");
    let t = D(e);
    t && t !== Y && (yield V(t));
}
function* _(e) {
    for(let n in e)g(e, n) && (yield y(n, m(e, n), "observablehq--key"));
    for (let n of x(e))yield y(h(n), m(e, n), "observablehq--symbol");
    let t = D(e);
    t && t !== Y && (yield V(t));
}
function* ce(e) {
    for (let [t, n] of e)yield y(t, n, "observablehq--key");
}
function V(e) {
    let t = document.createElement("div"), n = t.appendChild(document.createElement("span"));
    return t.className = "observablehq--field", n.className = "observablehq--prototype-key", n.textContent = "  <prototype>", t.appendChild(document.createTextNode(": ")), t.appendChild(d(e, void 0, void 0, void 0, !0)), t;
}
function y(e, t, n) {
    let r = document.createElement("div"), o = r.appendChild(document.createElement("span"));
    return r.className = "observablehq--field", o.className = n, o.textContent = `  ${e}`, r.appendChild(document.createTextNode(": ")), r.appendChild(d(t)), r;
}
function le(e, t) {
    let n = document.createElement("div");
    return n.className = "observablehq--field", n.appendChild(document.createTextNode("  ")), n.appendChild(d(e)), n.appendChild(document.createTextNode(" => ")), n.appendChild(d(t)), n;
}
function G(e) {
    let t = document.createElement("div");
    return t.className = "observablehq--field", t.appendChild(document.createTextNode("  ")), t.appendChild(d(e)), t;
}
function H(e) {
    let t = globalThis.getSelection();
    return t.type === "Range" && (t.containsNode(e, !0) || e.contains(t.anchorNode) || e.contains(t.focusNode));
}
function N(e, t, n, r) {
    let o = L(e), a, i, l, f;
    if (e instanceof Map ? e instanceof e.constructor ? (a = `Map(${e.size})`, i = de) : (a = "Map()", i = q) : e instanceof Set ? e instanceof e.constructor ? (a = `Set(${e.size})`, i = pe) : (a = "Set()", i = q) : o ? (a = `${e.constructor.name}(${e.length})`, i = ue) : (f = $1(e)) ? (a = `Immutable.${f.name}${f.name === "Record" ? "" : `(${e.size})`}`, o = f.arrayish, i = f.arrayish ? me : f.setish ? fe : he) : (a = v(e), i = q), t) {
        let c = document.createElement("span");
        return c.className = "observablehq--shallow", n && c.appendChild(p(n)), c.appendChild(document.createTextNode(a)), c.addEventListener("mouseup", function(E) {
            H(c) || (E.stopPropagation(), C(c, N(e)));
        }), c;
    }
    let s = document.createElement("span");
    s.className = "observablehq--collapsed", n && s.appendChild(p(n));
    let u = s.appendChild(document.createElement("a"));
    u.innerHTML = `<svg width=8 height=8 class='observablehq--caret'>
    <path d='M7 4L1 8V0z' fill='currentColor' />
  </svg>`, u.appendChild(document.createTextNode(`${a}${o ? " [" : " {"}`)), s.addEventListener("mouseup", function(c) {
        H(s) || (c.stopPropagation(), C(s, S(e, null, n, r)));
    }, !0), i = i(e);
    for(let c = 0; !(l = i.next()).done && c < 20; ++c)c > 0 && s.appendChild(document.createTextNode(", ")), s.appendChild(l.value);
    return l.done || s.appendChild(document.createTextNode(", \u2026")), s.appendChild(document.createTextNode(o ? "]" : "}")), s;
}
function* de(e) {
    for (let [t, n] of e)yield ye(t, n);
    yield* q(e);
}
function* pe(e) {
    for (let t of e)yield d(t, !0);
    yield* q(e);
}
function* fe(e) {
    for (let t of e)yield d(t, !0);
}
function* me(e) {
    let t = -1, n = 0;
    for(let r = e.size; n < r; ++n)n > t + 1 && (yield w(n - t - 1)), yield d(e.get(n), !0), t = n;
    n > t + 1 && (yield w(n - t - 1));
}
function* ue(e) {
    let t = -1, n = 0;
    for(let r = e.length; n < r; ++n)n in e && (n > t + 1 && (yield w(n - t - 1)), yield d(m(e, n), !0), t = n);
    n > t + 1 && (yield w(n - t - 1));
    for(let r in e)!k(r) && g(e, r) && (yield T(r, m(e, r), "observablehq--key"));
    for (let r of x(e))yield T(h(r), m(e, r), "observablehq--symbol");
}
function* q(e) {
    for(let t in e)g(e, t) && (yield T(t, m(e, t), "observablehq--key"));
    for (let t of x(e))yield T(h(t), m(e, t), "observablehq--symbol");
}
function* he(e) {
    for (let [t, n] of e)yield T(t, n, "observablehq--key");
}
function w(e) {
    let t = document.createElement("span");
    return t.className = "observablehq--empty", t.textContent = e === 1 ? "empty" : `empty \xD7 ${e}`, t;
}
function T(e, t, n) {
    let r = document.createDocumentFragment(), o = r.appendChild(document.createElement("span"));
    return o.className = n, o.textContent = e, r.appendChild(document.createTextNode(": ")), r.appendChild(d(t, !0)), r;
}
function ye(e, t) {
    let n = document.createDocumentFragment();
    return n.appendChild(d(e, !0)), n.appendChild(document.createTextNode(" => ")), n.appendChild(d(t, !0)), n;
}
function F(e) {
    return f(e, "Invalid Date");
}
var xe = Error.prototype.toString;
function P(e) {
    return e.stack || xe.call(e);
}
var Ce = RegExp.prototype.toString;
function R(e) {
    return Ce.call(e);
}
var B = 20;
function U(e, t, n, r) {
    if (t === !1) {
        if (J(e, /["\n]/g) <= J(e, /`|\${/g)) {
            let s = document.createElement("span");
            r && s.appendChild(p(r));
            let u = s.appendChild(document.createElement("span"));
            return u.className = "observablehq--string", u.textContent = JSON.stringify(e), s;
        }
        let i = e.split(`
`);
        if (i.length > B && !n) {
            let s = document.createElement("div");
            r && s.appendChild(p(r));
            let u = s.appendChild(document.createElement("span"));
            u.className = "observablehq--string", u.textContent = "`" + K(i.slice(0, B).join(`
`));
            let c = s.appendChild(document.createElement("span")), E = i.length - B;
            return c.textContent = `Show ${E} truncated line${E > 1 ? "s" : ""}`, c.className = "observablehq--string-expand", c.addEventListener("mouseup", function(A) {
                A.stopPropagation(), C(s, d(e, t, !0, r));
            }), s;
        }
        let l = document.createElement("span");
        r && l.appendChild(p(r));
        let f = l.appendChild(document.createElement("span"));
        return f.className = `observablehq--string${n ? " observablehq--expanded" : ""}`, f.textContent = "`" + K(e) + "`", l;
    }
    let o = document.createElement("span");
    r && o.appendChild(p(r));
    let a = o.appendChild(document.createElement("span"));
    return a.className = "observablehq--string", a.textContent = JSON.stringify(e.length > 100 ? `${e.slice(0, 50)}\u2026${e.slice(-49)}` : e), o;
}
function K(e) {
    return e.replace(/[\\`\x00-\x09\x0b-\x19]|\${/g, Ee);
}
function Ee(e) {
    var t = e.charCodeAt(0);
    switch(t){
        case 8:
            return "\\b";
        case 9:
            return "\\t";
        case 11:
            return "\\v";
        case 12:
            return "\\f";
        case 13:
            return "\\r";
    }
    return t < 16 ? "\\x0" + t.toString(16) : t < 32 ? "\\x" + t.toString(16) : "\\" + e;
}
function J(e, t) {
    for(var n = 0; t.exec(e);)++n;
    return n;
}
var ge = Function.prototype.toString, Ne = {
    prefix: "async \u0192"
}, ve = {
    prefix: "async \u0192*"
}, W = {
    prefix: "class"
}, _e = {
    prefix: "\u0192"
}, Se = {
    prefix: "\u0192*"
};
function z(e, t) {
    var n, r, o = ge.call(e);
    switch(e.constructor && e.constructor.name){
        case "AsyncFunction":
            n = Ne;
            break;
        case "AsyncGeneratorFunction":
            n = ve;
            break;
        case "GeneratorFunction":
            n = Se;
            break;
        default:
            n = /^class\b/.test(o) ? W : _e;
            break;
    }
    return n === W ? M(n, "", t) : (r = /^(?:async\s*)?(\w+)\s*=>/.exec(o)) ? M(n, "(" + r[1] + ")", t) : (r = /^(?:async\s*)?\(\s*(\w+(?:\s*,\s*\w+)*)?\s*\)/.exec(o)) ? M(n, r[1] ? "(" + r[1].replace(/\s*,\s*/g, ", ") + ")" : "()", t) : (r = /^(?:async\s*)?function(?:\s*\*)?(?:\s*\w+)?\s*\(\s*(\w+(?:\s*,\s*\w+)*)?\s*\)/.exec(o)) ? M(n, r[1] ? "(" + r[1].replace(/\s*,\s*/g, ", ") + ")" : "()", t) : M(n, "(\u2026)", t);
}
function M(e, t, n) {
    var r = document.createElement("span");
    r.className = "observablehq--function", n && r.appendChild(p(n));
    var o = r.appendChild(document.createElement("span"));
    return o.className = "observablehq--keyword", o.textContent = e.prefix, r.appendChild(document.createTextNode(t)), r;
}
var { prototype: { toString: qe } } = Object;
function d(e, t, n, r, o) {
    let a = typeof e;
    switch(a){
        case "boolean":
        case "undefined":
            {
                e += "";
                break;
            }
        case "number":
            {
                e = e === 0 && 1 / e < 0 ? "-0" : e + "";
                break;
            }
        case "bigint":
            {
                e = e + "n";
                break;
            }
        case "symbol":
            {
                e = h(e, r);
                break;
            }
        case "function":
            return z(e, r);
        case "string":
            return U(e, t, n, r);
        default:
            {
                if (e === null) {
                    a = null, e = "null";
                    break;
                }
                if (e instanceof Date) {
                    a = "date", e = F(e, r);
                    break;
                }
                if (e === O) {
                    a = "forbidden", e = "[forbidden]";
                    break;
                }
                switch(qe.call(e)){
                    case "[object RegExp]":
                        {
                            a = "regexp", e = R(e, r);
                            break;
                        }
                    case "[object Error]":
                    case "[object DOMException]":
                        {
                            a = "error", e = P(e, r);
                            break;
                        }
                    default:
                        return (n ? S : N)(e, t, r, o);
                }
                break;
            }
    }
    let i = document.createElement("span");
    r && i.appendChild(p(r));
    let l = i.appendChild(document.createElement("span"));
    return l.className = `observablehq--${a}`, l.textContent = e, i;
}
function C(e, t) {
    e.classList.contains("observablehq--inspect") && t.classList.add("observablehq--inspect"), e.parentNode.replaceChild(t, e), b(t, "load");
}
var Te = /\s+\(\d+:\d+\)$/m, I = class {
    constructor(t){
        if (!t) throw new Error("invalid node");
        this._node = t, t.classList.add("observablehq");
    }
    pending() {
        let { _node: t } = this;
        t.classList.remove("observablehq--error"), t.classList.add("observablehq--running");
    }
    fulfilled(t, n) {
        let { _node: r } = this;
        if ((!Me(t) || t.parentNode && t.parentNode !== r) && (t = d(t, !1, r.firstChild && r.firstChild.classList && r.firstChild.classList.contains("observablehq--expanded"), n), t.classList.add("observablehq--inspect")), r.classList.remove("observablehq--running", "observablehq--error"), r.firstChild !== t) if (r.firstChild) {
            for(; r.lastChild !== r.firstChild;)r.removeChild(r.lastChild);
            r.replaceChild(t, r.firstChild);
        } else r.appendChild(t);
        b(r, "update");
    }
    rejected(t, n) {
        let { _node: r } = this;
        for(r.classList.remove("observablehq--running"), r.classList.add("observablehq--error"); r.lastChild;)r.removeChild(r.lastChild);
        var o = document.createElement("div");
        o.className = "observablehq--inspect", n && o.appendChild(p(n)), o.appendChild(document.createTextNode((t + "").replace(Te, ""))), r.appendChild(o), b(r, "error", {
            error: t
        });
    }
};
I.into = function(e) {
    if (typeof e == "string" && (e = document.querySelector(e), e == null)) throw new Error("container not found");
    return function() {
        return new I(e.appendChild(document.createElement("div")));
    };
};
function Me(e) {
    return (e instanceof Element || e instanceof Text) && e instanceof e.constructor;
}
var __setImmediate$ = (cb, ...args)=>({
        $t: setTimeout(cb, 0, ...args),
        [Symbol.dispose] () {
            clearTimeout(this.t);
        }
    });
var c = class extends Error {
    constructor(t, i){
        super(t), this.input = i;
    }
};
c.prototype.name = "RuntimeError";
function R1(e) {
    return e && typeof e.next == "function" && typeof e.return == "function";
}
function v1(e) {
    return ()=>e;
}
function b1(e) {
    return e;
}
function k1(e) {
    return ()=>{
        throw e;
    };
}
var A = Array.prototype, L1 = A.map, Me1 = A.forEach;
function f1() {}
var x1 = 1, w1 = 2, g1 = 3, m1 = Symbol("no-observer"), $2 = Promise.resolve();
function p1(e, t, i, u) {
    i || (i = m1), Object.defineProperties(this, {
        _observer: {
            value: i,
            writable: !0
        },
        _definition: {
            value: P1,
            writable: !0
        },
        _duplicate: {
            value: void 0,
            writable: !0
        },
        _duplicates: {
            value: void 0,
            writable: !0
        },
        _indegree: {
            value: NaN,
            writable: !0
        },
        _inputs: {
            value: [],
            writable: !0
        },
        _invalidate: {
            value: f1,
            writable: !0
        },
        _module: {
            value: t
        },
        _name: {
            value: null,
            writable: !0
        },
        _outputs: {
            value: new Set,
            writable: !0
        },
        _promise: {
            value: $2,
            writable: !0
        },
        _reachable: {
            value: i !== m1,
            writable: !0
        },
        _rejector: {
            value: D1(this)
        },
        _shadow: {
            value: C1(t, u)
        },
        _type: {
            value: e
        },
        _value: {
            value: void 0,
            writable: !0
        },
        _version: {
            value: 0,
            writable: !0
        }
    });
}
Object.defineProperties(p1.prototype, {
    _pending: {
        value: H1,
        writable: !0,
        configurable: !0
    },
    _fulfilled: {
        value: J1,
        writable: !0,
        configurable: !0
    },
    _rejected: {
        value: K1,
        writable: !0,
        configurable: !0
    },
    _resolve: {
        value: U1,
        writable: !0,
        configurable: !0
    },
    define: {
        value: F1,
        writable: !0,
        configurable: !0
    },
    delete: {
        value: G1,
        writable: !0,
        configurable: !0
    },
    import: {
        value: B1,
        writable: !0,
        configurable: !0
    }
});
function C1(e, t) {
    return t?.shadow ? new Map(Object.entries(t.shadow).map(([i, u])=>[
            i,
            new p1(w1, e).define([], u)
        ])) : null;
}
function q1(e) {
    e._module._runtime._dirty.add(e), e._outputs.add(this);
}
function z1(e) {
    e._module._runtime._dirty.add(e), e._outputs.delete(this);
}
function P1() {
    throw P1;
}
function d1() {
    throw d1;
}
function D1(e) {
    return (t)=>{
        throw t === d1 ? t : t === P1 ? new c(`${e._name} is not defined`, e._name) : t instanceof Error && t.message ? new c(t.message, e._name) : new c(`${e._name} could not be resolved`, e._name);
    };
}
function Y1(e) {
    return ()=>{
        throw new c(`${e} is defined more than once`);
    };
}
function F1(e, t, i) {
    switch(arguments.length){
        case 1:
            {
                i = e, e = t = null;
                break;
            }
        case 2:
            {
                i = t, typeof e == "string" ? t = null : (t = e, e = null);
                break;
            }
    }
    return S1.call(this, e == null ? null : String(e), t == null ? [] : L1.call(t, this._resolve, this), typeof i == "function" ? i : v1(i));
}
function U1(e) {
    return this._shadow?.get(e) ?? this._module._resolve(e);
}
function S1(e, t, i) {
    let u = this._module._scope, a = this._module._runtime;
    if (this._inputs.forEach(z1, this), t.forEach(q1, this), this._inputs = t, this._definition = i, this._value = void 0, i === f1 ? a._variables.delete(this) : a._variables.add(this), e !== this._name || u.get(e) !== this) {
        let n, r;
        if (this._name) if (this._outputs.size) u.delete(this._name), r = this._module._resolve(this._name), r._outputs = this._outputs, this._outputs = new Set, r._outputs.forEach(function(o) {
            o._inputs[o._inputs.indexOf(this)] = r;
        }, this), r._outputs.forEach(a._updates.add, a._updates), a._dirty.add(r).add(this), u.set(this._name, r);
        else if ((r = u.get(this._name)) === this) u.delete(this._name);
        else if (r._type === g1) r._duplicates.delete(this), this._duplicate = void 0, r._duplicates.size === 1 && (r = r._duplicates.keys().next().value, n = u.get(this._name), r._outputs = n._outputs, n._outputs = new Set, r._outputs.forEach(function(o) {
            o._inputs[o._inputs.indexOf(n)] = r;
        }), r._definition = r._duplicate, r._duplicate = void 0, a._dirty.add(n).add(r), a._updates.add(r), u.set(this._name, r));
        else throw new Error;
        if (this._outputs.size) throw new Error;
        e && ((r = u.get(e)) ? r._type === g1 ? (this._definition = Y1(e), this._duplicate = i, r._duplicates.add(this)) : r._type === w1 ? (this._outputs = r._outputs, r._outputs = new Set, this._outputs.forEach(function(o) {
            o._inputs[o._inputs.indexOf(r)] = this;
        }, this), a._dirty.add(r).add(this), u.set(e, this)) : (r._duplicate = r._definition, this._duplicate = i, n = new p1(g1, this._module), n._name = e, n._definition = this._definition = r._definition = Y1(e), n._outputs = r._outputs, r._outputs = new Set, n._outputs.forEach(function(o) {
            o._inputs[o._inputs.indexOf(r)] = n;
        }), n._duplicates = new Set([
            this,
            r
        ]), a._dirty.add(r).add(n), a._updates.add(r).add(n), u.set(e, n)) : u.set(e, this)), this._name = e;
    }
    return this._version > 0 && ++this._version, a._updates.add(this), a._compute(), this;
}
function B1(e, t, i) {
    return arguments.length < 3 && (i = t, t = e), S1.call(this, String(t), [
        i._resolve(String(e))
    ], b1);
}
function G1() {
    return S1.call(this, null, [], f1);
}
function H1() {
    this._observer.pending && this._observer.pending();
}
function J1(e) {
    this._observer.fulfilled && this._observer.fulfilled(e, this._name);
}
function K1(e) {
    this._observer.rejected && this._observer.rejected(e, this._name);
}
var I1 = Symbol("variable"), O1 = Symbol("invalidation"), M1 = Symbol("visibility");
function y1(e, t = []) {
    Object.defineProperties(this, {
        _runtime: {
            value: e
        },
        _scope: {
            value: new Map
        },
        _builtins: {
            value: new Map([
                [
                    "@variable",
                    I1
                ],
                [
                    "invalidation",
                    O1
                ],
                [
                    "visibility",
                    M1
                ],
                ...t
            ])
        },
        _source: {
            value: null,
            writable: !0
        }
    });
}
Object.defineProperties(y1.prototype, {
    _resolve: {
        value: ie1,
        writable: !0,
        configurable: !0
    },
    redefine: {
        value: Q1,
        writable: !0,
        configurable: !0
    },
    define: {
        value: W1,
        writable: !0,
        configurable: !0
    },
    derive: {
        value: te1,
        writable: !0,
        configurable: !0
    },
    import: {
        value: X1,
        writable: !0,
        configurable: !0
    },
    value: {
        value: ee1,
        writable: !0,
        configurable: !0
    },
    variable: {
        value: Z1,
        writable: !0,
        configurable: !0
    },
    builtin: {
        value: ne1,
        writable: !0,
        configurable: !0
    }
});
function Q1(e) {
    let t = this._scope.get(e);
    if (!t) throw new c(`${e} is not defined`);
    if (t._type === g1) throw new c(`${e} is defined more than once`);
    return t.define.apply(t, arguments);
}
function W1() {
    let e = new p1(x1, this);
    return e.define.apply(e, arguments);
}
function X1() {
    let e = new p1(x1, this);
    return e.import.apply(e, arguments);
}
function Z1(e, t) {
    return new p1(x1, this, e, t);
}
async function ee1(e) {
    let t = this._scope.get(e);
    if (!t) throw new c(`${e} is not defined`);
    if (t._observer === m1) {
        t = this.variable(!0).define([
            e
        ], b1);
        try {
            return await j1(this._runtime, t);
        } finally{
            t.delete();
        }
    } else return j1(this._runtime, t);
}
async function j1(e, t) {
    await e._compute();
    try {
        return await t._promise;
    } catch (i) {
        if (i === d1) return j1(e, t);
        throw i;
    }
}
function te1(e, t) {
    let i = new Map, u = new Set, a = [];
    function n(o) {
        let s = i.get(o);
        return s || (s = new y1(o._runtime, o._builtins), s._source = o, i.set(o, s), a.push([
            s,
            o
        ]), u.add(o), s);
    }
    let r = n(this);
    for (let o of e){
        let { alias: s, name: _ } = typeof o == "object" ? o : {
            name: o
        };
        r.import(_, s ?? _, t);
    }
    for (let o of u)for (let [s, _] of o._scope)if (_._definition === b1) {
        if (o === this && r._scope.has(s)) continue;
        let l = _._inputs[0]._module;
        l._source && n(l);
    }
    for (let [o, s] of a)for (let [_, l] of s._scope){
        let h = o._scope.get(_);
        if (!(h && h._type !== w1)) if (l._definition === b1) {
            let E = l._inputs[0], N = E._module;
            o.import(E._name, _, i.get(N) || N);
        } else o.define(_, l._inputs.map(re1), l._definition);
    }
    return r;
}
function ie1(e) {
    let t = this._scope.get(e), i;
    if (!t) if (t = new p1(w1, this), this._builtins.has(e)) t.define(e, v1(this._builtins.get(e)));
    else if (this._runtime._builtin._scope.has(e)) t.import(e, this._runtime._builtin);
    else {
        try {
            i = this._runtime._global(e);
        } catch (u) {
            return t.define(e, k1(u));
        }
        i === void 0 ? this._scope.set(t._name = e, t) : t.define(e, v1(i));
    }
    return t;
}
function ne1(e, t) {
    this._builtins.set(e, t);
}
function re1(e) {
    return e._name;
}
var oe1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : typeof __setImmediate$ == "function" ? __setImmediate$ : (e)=>setTimeout(e, 0);
function V1(e, t = xe1) {
    let i = this.module();
    if (Object.defineProperties(this, {
        _dirty: {
            value: new Set
        },
        _updates: {
            value: new Set
        },
        _precomputes: {
            value: [],
            writable: !0
        },
        _computing: {
            value: null,
            writable: !0
        },
        _init: {
            value: null,
            writable: !0
        },
        _modules: {
            value: new Map
        },
        _variables: {
            value: new Set
        },
        _disposed: {
            value: !1,
            writable: !0
        },
        _builtin: {
            value: i
        },
        _global: {
            value: t
        }
    }), e) for(let u in e)new p1(w1, i).define(u, [], e[u]);
}
Object.defineProperties(V1.prototype, {
    _precompute: {
        value: le1,
        writable: !0,
        configurable: !0
    },
    _compute: {
        value: _e1,
        writable: !0,
        configurable: !0
    },
    _computeSoon: {
        value: ae1,
        writable: !0,
        configurable: !0
    },
    _computeNow: {
        value: ce1,
        writable: !0,
        configurable: !0
    },
    dispose: {
        value: ue1,
        writable: !0,
        configurable: !0
    },
    module: {
        value: se1,
        writable: !0,
        configurable: !0
    }
});
function ue1() {
    this._computing = Promise.resolve(), this._disposed = !0, this._variables.forEach((e)=>{
        e._invalidate(), e._version = NaN;
    });
}
function se1(e, t = f1) {
    let i;
    if (e === void 0) return (i = this._init) ? (this._init = null, i) : new y1(this);
    if (i = this._modules.get(e), i) return i;
    this._init = i = new y1(this), this._modules.set(e, i);
    try {
        e(this, t);
    } finally{
        this._init = null;
    }
    return i;
}
function le1(e) {
    this._precomputes.push(e), this._compute();
}
function _e1() {
    return this._computing || (this._computing = this._computeSoon());
}
function ae1() {
    return new Promise(oe1).then(()=>this._disposed ? void 0 : this._computeNow());
}
async function ce1() {
    let e = [], t, i, u = this._precomputes;
    if (u.length) {
        this._precomputes = [];
        for (let n of u)n();
        await fe1(3);
    }
    t = new Set(this._dirty), t.forEach(function(n) {
        n._inputs.forEach(t.add, t);
        let r = Ee1(n);
        r > n._reachable ? this._updates.add(n) : r < n._reachable && n._invalidate(), n._reachable = r;
    }, this), t = new Set(this._updates), t.forEach(function(n) {
        n._reachable ? (n._indegree = 0, n._outputs.forEach(t.add, t)) : (n._indegree = NaN, t.delete(n));
    }), this._computing = null, this._updates.clear(), this._dirty.clear(), t.forEach(function(n) {
        n._outputs.forEach(pe1);
    });
    do {
        for(t.forEach(function(n) {
            n._indegree === 0 && e.push(n);
        }); i = e.pop();)be(i), i._outputs.forEach(a), t.delete(i);
        t.forEach(function(n) {
            de1(n) && (ge1(n, new c("circular definition")), n._outputs.forEach(he1), t.delete(n));
        });
    }while (t.size)
    function a(n) {
        --n._indegree === 0 && e.push(n);
    }
}
function fe1(e = 0) {
    let t = Promise.resolve();
    for(let i = 0; i < e; ++i)t = t.then(()=>{});
    return t;
}
function de1(e) {
    let t = new Set(e._inputs);
    for (let i of t){
        if (i === e) return !0;
        i._inputs.forEach(t.add, t);
    }
    return !1;
}
function pe1(e) {
    ++e._indegree;
}
function he1(e) {
    --e._indegree;
}
function me1(e) {
    return e._promise.catch(e._rejector);
}
function T1(e) {
    return new Promise(function(t) {
        e._invalidate = t;
    });
}
function we(e, t) {
    let i = typeof IntersectionObserver == "function" && t._observer && t._observer._node, u = !i, a = f1, n = f1, r, o;
    return i && (o = new IntersectionObserver(([s])=>(u = s.isIntersecting) && (r = null, a())), o.observe(i), e.then(()=>(o.disconnect(), o = null, n()))), function(s) {
        return u ? Promise.resolve(s) : o ? (r || (r = new Promise((_, l)=>(a = _, n = l))), r.then(()=>s)) : Promise.reject();
    };
}
function be(e) {
    e._invalidate(), e._invalidate = f1, e._pending();
    let t = e._value, i = ++e._version, u = e._inputs, a = e._definition, n = null, r = e._promise = e._promise.then(o, o).then(s).then(_);
    function o() {
        return Promise.all(u.map(me1));
    }
    function s(l) {
        if (e._version !== i) throw d1;
        for(let h = 0, E = l.length; h < E; ++h)switch(l[h]){
            case O1:
                {
                    l[h] = n = T1(e);
                    break;
                }
            case M1:
                {
                    n || (n = T1(e)), l[h] = we(n, e);
                    break;
                }
            case I1:
                {
                    l[h] = e;
                    break;
                }
        }
        return a.apply(t, l);
    }
    function _(l) {
        if (e._version !== i) throw d1;
        return R1(l) ? ((n || T1(e)).then(ye1(l)), ve1(e, i, l)) : l;
    }
    r.then((l)=>{
        e._value = l, e._fulfilled(l);
    }, (l)=>{
        l === d1 || e._version !== i || (e._value = void 0, e._rejected(l));
    });
}
function ve1(e, t, i) {
    let u = e._module._runtime, a;
    function n(s) {
        return new Promise((_)=>_(i.next(a))).then(({ done: _, value: l })=>_ ? void 0 : Promise.resolve(l).then(s));
    }
    function r() {
        let s = n((_)=>{
            if (e._version !== t) throw d1;
            return a = _, o(_, s).then(()=>u._precompute(r)), e._fulfilled(_), _;
        });
        s.catch((_)=>{
            _ === d1 || e._version !== t || (o(void 0, s), e._rejected(_));
        });
    }
    function o(s, _) {
        return e._value = s, e._promise = _, e._outputs.forEach(u._updates.add, u._updates), u._compute();
    }
    return n((s)=>{
        if (e._version !== t) throw d1;
        return a = s, u._precompute(r), s;
    });
}
function ge1(e, t) {
    e._invalidate(), e._invalidate = f1, e._pending(), ++e._version, e._indegree = NaN, (e._promise = Promise.reject(t)).catch(f1), e._value = void 0, e._rejected(t);
}
function ye1(e) {
    return function() {
        e.return();
    };
}
function Ee1(e) {
    if (e._observer !== m1) return !0;
    let t = new Set(e._outputs);
    for (let i of t){
        if (i._observer !== m1) return !0;
        i._outputs.forEach(t.add, t);
    }
    return !1;
}
function xe1(e) {
    return globalThis[e];
}
var y2 = {}, A1 = {}, x2 = 34, w2 = 10, E = 13;
function P2(r) {
    return new Function("d", "return {" + r.map(function(e, o) {
        return JSON.stringify(e) + ": d[" + o + '] || ""';
    }).join(",") + "}");
}
function Z2(r, e) {
    var o = P2(r);
    return function(a, s) {
        return e(o(a), s, r);
    };
}
function D2(r) {
    var e = Object.create(null), o = [];
    return r.forEach(function(a) {
        for(var s in a)s in e || o.push(e[s] = s);
    }), o;
}
function c1(r, e) {
    var o = r + "", a = o.length;
    return a < e ? new Array(e - a + 1).join(0) + o : o;
}
function H2(r) {
    return r < 0 ? "-" + c1(-r, 6) : r > 9999 ? "+" + c1(r, 6) : c1(r, 4);
}
function L2(r) {
    var e = r.getUTCHours(), o = r.getUTCMinutes(), a = r.getUTCSeconds(), s = r.getUTCMilliseconds();
    return isNaN(r) ? "Invalid Date" : H2(r.getUTCFullYear(), 4) + "-" + c1(r.getUTCMonth() + 1, 2) + "-" + c1(r.getUTCDate(), 2) + (s ? "T" + c1(e, 2) + ":" + c1(o, 2) + ":" + c1(a, 2) + "." + c1(s, 3) + "Z" : a ? "T" + c1(e, 2) + ":" + c1(o, 2) + ":" + c1(a, 2) + "Z" : o || e ? "T" + c1(e, 2) + ":" + c1(o, 2) + "Z" : "");
}
function F2(r) {
    var e = new RegExp('["' + r + `
\r]`), o = r.charCodeAt(0);
    function a(t, n) {
        var u, i, f = s(t, function(l, m) {
            if (u) return u(l, m - 1);
            i = l, u = n ? Z2(l, n) : P2(l);
        });
        return f.columns = i || [], f;
    }
    function s(t, n) {
        var u = [], i = t.length, f = 0, l = 0, m, N = i <= 0, d = !1;
        t.charCodeAt(i - 1) === w2 && --i, t.charCodeAt(i - 1) === E && --i;
        function U() {
            if (N) return A1;
            if (d) return d = !1, y2;
            var T, g = f, R;
            if (t.charCodeAt(g) === x2) {
                for(; f++ < i && t.charCodeAt(f) !== x2 || t.charCodeAt(++f) === x2;);
                return (T = f) >= i ? N = !0 : (R = t.charCodeAt(f++)) === w2 ? d = !0 : R === E && (d = !0, t.charCodeAt(f) === w2 && ++f), t.slice(g + 1, T - 1).replace(/""/g, '"');
            }
            for(; f < i;){
                if ((R = t.charCodeAt(T = f++)) === w2) d = !0;
                else if (R === E) d = !0, t.charCodeAt(f) === w2 && ++f;
                else if (R !== o) continue;
                return t.slice(g, T);
            }
            return N = !0, t.slice(g, i);
        }
        for(; (m = U()) !== A1;){
            for(var C = []; m !== y2 && m !== A1;)C.push(m), m = U();
            n && (C = n(C, l++)) == null || u.push(C);
        }
        return u;
    }
    function j(t, n) {
        return t.map(function(u) {
            return n.map(function(i) {
                return h(u[i]);
            }).join(r);
        });
    }
    function I(t, n) {
        return n == null && (n = D2(t)), [
            n.map(h).join(r)
        ].concat(j(t, n)).join(`
`);
    }
    function O(t, n) {
        return n == null && (n = D2(t)), j(t, n).join(`
`);
    }
    function M(t) {
        return t.map(B).join(`
`);
    }
    function B(t) {
        return t.map(h).join(r);
    }
    function h(t) {
        return t == null ? "" : t instanceof Date ? L2(t) : e.test(t += "") ? '"' + t.replace(/"/g, '""') + '"' : t;
    }
    return {
        parse: a,
        parseRows: s,
        format: I,
        formatBody: O,
        formatRows: M,
        formatRow: B,
        formatValue: h
    };
}
var p2 = F2(","), S2 = p2.parse, Y2 = p2.parseRows, z2 = p2.format, J2 = p2.formatBody, Q2 = p2.formatRows, W2 = p2.formatRow, $3 = p2.formatValue;
var v2 = F2("	"), k2 = v2.parse, q2 = v2.parseRows, G2 = v2.format, K2 = v2.formatBody, X2 = v2.formatRows, _1 = v2.formatRow, b2 = v2.formatValue;
function V2(r) {
    for(var e in r){
        var o = r[e].trim(), a, s;
        if (!o) o = null;
        else if (o === "true") o = !0;
        else if (o === "false") o = !1;
        else if (o === "NaN") o = NaN;
        else if (!isNaN(a = +o)) o = a;
        else if (s = o.match(/^([-+]\d{2})?\d{4}(-\d{2}(-\d{2})?)?(T\d{2}:\d{2}(:\d{2}(\.\d{3})?)?(Z|[-+]\d{2}:\d{2})?)?$/)) rr && s[4] && !s[7] && (o = o.replace(/-/g, "/").replace(/T/, " ")), o = new Date(o);
        else continue;
        r[e] = o;
    }
    return r;
}
var rr = new Date("2019-01-01T00:00").getHours() || new Date("2019-07-01T00:00").getHours();
var h1 = new Map, p3 = [], d2 = p3.map, x3 = p3.some, y3 = p3.hasOwnProperty, j2 = /^((?:@[^/@]+\/)?[^/@]+)(?:@([^/]+))?(?:\/(.*))?$/, P3 = /^\d+\.\d+\.\d+(-[\w-.+]+)?$/, w3 = /(?:\.[^/]*|\/)$/, f2 = class extends Error {
    constructor(o){
        super(o);
    }
};
f2.prototype.name = f2.name;
function m2(e) {
    let o = j2.exec(e);
    return o && {
        name: o[1],
        version: o[2],
        path: o[3]
    };
}
function k3(e = "https://cdn.jsdelivr.net/npm/", o = [
    "unpkg",
    "jsdelivr",
    "browser",
    "main"
]) {
    if (!/\/$/.test(e)) throw new Error("origin lacks trailing slash");
    function s(l) {
        for (let n of o){
            let r = l[n];
            if (typeof r == "string") return r.startsWith("./") && (r = r.slice(2)), w3.test(r) ? r : `${r}.js`;
        }
    }
    function u(l) {
        let n = `${e}${l.name}${l.version ? `@${l.version}` : ""}/package.json`, r = h1.get(n);
        return r || h1.set(n, r = fetch(n).then((t)=>{
            if (!t.ok) throw new f2("unable to load package.json");
            return t.redirected && !h1.has(t.url) && h1.set(t.url, r), t.json();
        })), r;
    }
    return async function(n, r) {
        if (n.startsWith(e) && (n = n.substring(e.length)), /^(\w+:)|\/\//i.test(n)) return n;
        if (/^[.]{0,2}\//i.test(n)) return new URL(n, r ?? location).href;
        if (!n.length || /^[\s._]/.test(n) || /\s$/.test(n)) throw new f2("illegal name");
        let t = m2(n);
        if (!t) return `${e}${n}`;
        if (!t.version && r != null && r.startsWith(e)) {
            let c = await u(m2(r.substring(e.length)));
            t.version = c.dependencies && c.dependencies[t.name] || c.peerDependencies && c.peerDependencies[t.name];
        }
        if (t.path && !w3.test(t.path) && (t.path += ".js"), t.path && t.version && P3.test(t.version)) return `${e}${t.name}@${t.version}/${t.path}`;
        let i = await u(t);
        return `${e}${i.name}@${i.version}/${t.path || s(i) || "index.js"}`;
    };
}
var O2 = $4(k3());
function $4(e) {
    let o = new Map, s = l(null);
    function u(t) {
        if (typeof t != "string") return t;
        let i = o.get(t);
        return i || o.set(t, i = new Promise((c, v)=>{
            let a = document.createElement("script");
            a.onload = ()=>{
                try {
                    c(p3.pop()(l(t)));
                } catch  {
                    v(new f2("invalid module"));
                }
                a.remove();
            }, a.onerror = ()=>{
                v(new f2("unable to load module")), a.remove();
            }, a.async = !0, a.src = t, globalThis.define = g2, document.head.appendChild(a);
        })), i;
    }
    function l(t) {
        return (i)=>Promise.resolve(e(i, t)).then(u);
    }
    function n(t) {
        return $4((i, c)=>i in t && (i = t[i], c = null, typeof i != "string") ? i : e(i, c));
    }
    function r(t) {
        return arguments.length > 1 ? Promise.all(d2.call(arguments, s)).then(q3) : s(t);
    }
    return r.alias = n, r.resolve = e, r;
}
function q3(e) {
    let o = {};
    for (let s of e)for(let u in s)y3.call(s, u) && (s[u] == null ? Object.defineProperty(o, u, {
        get: R2(s, u)
    }) : o[u] = s[u]);
    return o;
}
function R2(e, o) {
    return ()=>e[o];
}
function b3(e) {
    return e = e + "", e === "exports" || e === "module";
}
function g2(e, o, s) {
    let u = arguments.length;
    u < 2 ? (s = e, o = []) : u < 3 && (s = o, o = typeof e == "string" ? [] : e), p3.push(x3.call(o, b3) ? (l)=>{
        let n = {}, r = {
            exports: n
        };
        return Promise.all(d2.call(o, (t)=>(t = t + "", t === "exports" ? n : t === "module" ? r : l(t)))).then((t)=>(s.apply(null, t), r.exports));
    } : (l)=>Promise.all(d2.call(o, l)).then((n)=>typeof s == "function" ? s.apply(null, n) : s));
}
g2.amd = {};
(class extends Map {
    constructor(e, s = h2){
        if (super(), Object.defineProperties(this, {
            _intern: {
                value: new Map
            },
            _key: {
                value: s
            }
        }), e != null) for (let [r, f] of e)this.set(r, f);
    }
    get(e) {
        return super.get(n(this, e));
    }
    has(e) {
        return super.has(n(this, e));
    }
    set(e, s) {
        return super.set(i(this, e), s);
    }
    delete(e) {
        return super.delete(c2(this, e));
    }
}), class extends Set {
    constructor(e, s = h2){
        if (super(), Object.defineProperties(this, {
            _intern: {
                value: new Map
            },
            _key: {
                value: s
            }
        }), e != null) for (let r of e)this.add(r);
    }
    has(e) {
        return super.has(n(this, e));
    }
    add(e) {
        return super.add(i(this, e));
    }
    delete(e) {
        return super.delete(c2(this, e));
    }
};
function n({ _intern: t, _key: e }, s) {
    let r = e(s);
    return t.has(r) ? t.get(r) : s;
}
function i({ _intern: t, _key: e }, s) {
    let r = e(s);
    return t.has(r) ? t.get(r) : (t.set(r, s), s);
}
function c2({ _intern: t, _key: e }, s) {
    let r = e(s);
    return t.has(r) && (s = t.get(r), t.delete(r)), s;
}
function h2(t) {
    return t !== null && typeof t == "object" ? t.valueOf() : t;
}
function s(e, t) {
    return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function H3(e, t) {
    return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function F3(e) {
    let t, n, o;
    e.length !== 2 ? (t = s, n = (u, c)=>s(e(u), c), o = (u, c)=>e(u) - c) : (t = e === s || e === H3 ? e : Xe, n = e, o = e);
    function r(u, c, l = 0, m = u.length) {
        if (l < m) {
            if (t(c, c) !== 0) return m;
            do {
                let d = l + m >>> 1;
                n(u[d], c) < 0 ? l = d + 1 : m = d;
            }while (l < m)
        }
        return l;
    }
    function f(u, c, l = 0, m = u.length) {
        if (l < m) {
            if (t(c, c) !== 0) return m;
            do {
                let d = l + m >>> 1;
                n(u[d], c) <= 0 ? l = d + 1 : m = d;
            }while (l < m)
        }
        return l;
    }
    function i(u, c, l = 0, m = u.length) {
        let d = r(u, c, l, m - 1);
        return d > l && o(u[d - 1], c) > -o(u[d], c) ? d - 1 : d;
    }
    return {
        left: r,
        center: i,
        right: f
    };
}
function Xe() {
    return 0;
}
function b4(e) {
    return e === null ? NaN : +e;
}
var de2 = F3(s), ae2 = de2.right, Ye = de2.left, Ze = F3(b4).center;
me2(oe2), me2(tt);
function me2(e) {
    return function(t, n, o = n) {
        if (!((n = +n) >= 0)) throw new RangeError("invalid rx");
        if (!((o = +o) >= 0)) throw new RangeError("invalid ry");
        let { data: r, width: f, height: i } = t;
        if (!((f = Math.floor(f)) >= 0)) throw new RangeError("invalid width");
        if (!((i = Math.floor(i !== void 0 ? i : r.length / f)) >= 0)) throw new RangeError("invalid height");
        if (!f || !i || !n && !o) return t;
        let u = n && e(n), c = o && e(o), l = r.slice();
        return u && c ? (N1(u, l, r, f, i), N1(u, r, l, f, i), N1(u, l, r, f, i), q4(c, r, l, f, i), q4(c, l, r, f, i), q4(c, r, l, f, i)) : u ? (N1(u, r, l, f, i), N1(u, l, r, f, i), N1(u, r, l, f, i)) : c && (q4(c, r, l, f, i), q4(c, l, r, f, i), q4(c, r, l, f, i)), t;
    };
}
function N1(e, t, n, o, r) {
    for(let f = 0, i = o * r; f < i;)e(t, n, f, f += o, 1);
}
function q4(e, t, n, o, r) {
    for(let f = 0, i = o * r; f < o; ++f)e(t, n, f, f + i, o);
}
function tt(e) {
    let t = oe2(e);
    return (n, o, r, f, i)=>{
        r <<= 2, f <<= 2, i <<= 2, t(n, o, r + 0, f + 0, i), t(n, o, r + 1, f + 1, i), t(n, o, r + 2, f + 2, i), t(n, o, r + 3, f + 3, i);
    };
}
function oe2(e) {
    let t = Math.floor(e);
    if (t === e) return nt(e);
    let n = e - t, o = 2 * e + 1;
    return (r, f, i, u, c)=>{
        if (!((u -= c) >= i)) return;
        let l = t * f[i], m = c * t, d = m + c;
        for(let a = i, p = i + m; a < p; a += c)l += f[Math.min(u, a)];
        for(let a = i, p = u; a <= p; a += c)l += f[Math.min(u, a + m)], r[a] = (l + n * (f[Math.max(i, a - d)] + f[Math.min(u, a + d)])) / o, l -= f[Math.max(i, a - m)];
    };
}
function nt(e) {
    let t = 2 * e + 1;
    return (n, o, r, f, i)=>{
        if (!((f -= i) >= r)) return;
        let u = e * o[r], c = i * e;
        for(let l = r, m = r + c; l < m; l += i)u += o[Math.min(f, l)];
        for(let l = r, m = f; l <= m; l += i)u += o[Math.min(f, l + c)], n[l] = u / t, u -= o[Math.max(r, l - c)];
    };
}
var ye2 = Array.prototype, be1 = ye2.slice, un = ye2.map;
function $5(e, t = s) {
    let n, o = !1;
    if (t.length === 1) {
        let r;
        for (let f of e){
            let i = t(f);
            (o ? s(i, r) > 0 : s(i, i) === 0) && (n = f, r = i, o = !0);
        }
    } else for (let r of e)(o ? t(r, n) > 0 : t(r, r) === 0) && (n = r, o = !0);
    return n;
}
Fe(Math.random);
function Fe(e) {
    return function(n, o = 0, r = n.length) {
        let f = r - (o = +o);
        for(; f;){
            let i = e() * f-- | 0, u = n[f + o];
            n[f + o] = n[i + o], n[i + o] = u;
        }
        return n;
    };
}
function _e2(e) {
    if (typeof e[Symbol.iterator] != "function") throw new TypeError("values is not iterable");
    return Array.from(e).reverse();
}
var Pt = Object.defineProperty;
var M2 = (e, t)=>{
    for(var r in t)Pt(e, r, {
        get: t[r],
        enumerable: !0
    });
};
function h3(e, t, r) {
    return {
        resolve (n = r) {
            return `${e}@${t}/${n}`;
        }
    };
}
var we1 = h3("d3", "7.9.0", "dist/d3.min.js"), he2 = h3("@observablehq/inputs", "0.11.0", "dist/inputs.min.js"), be2 = h3("@observablehq/plot", "0.6.16", "dist/plot.umd.min.js"), ye3 = h3("@observablehq/graphviz", "0.2.1", "dist/graphviz.min.js"), B2 = h3("@observablehq/highlight.js", "2.0.0", "highlight.min.js"), Y3 = h3("@observablehq/katex", "0.11.1", "dist/katex.min.js"), ve2 = h3("lodash", "4.17.21", "lodash.min.js"), xe2 = h3("htl", "0.3.1", "dist/htl.min.js"), ge2 = h3("jszip", "3.10.1", "dist/jszip.min.js"), Ae = h3("marked", "0.3.12", "marked.min.js"), J3 = h3("sql.js", "1.8.0", "dist/sql-wasm.js"), Ee2 = h3("vega", "5.22.1", "build/vega.min.js"), Te1 = h3("vega-lite", "5.6.0", "build/vega-lite.min.js"), Ne1 = h3("vega-lite-api", "5.0.0", "build/vega-lite-api.min.js"), I2 = h3("apache-arrow", "4.0.1", "Arrow.es2015.min.js"), Se1 = h3("apache-arrow", "9.0.0", "+esm"), F4 = h3("apache-arrow", "11.0.0", "+esm"), je = h3("arquero", "4.8.8", "dist/arquero.min.js"), qe1 = h3("topojson-client", "3.1.0", "dist/topojson-client.min.js"), Oe = h3("exceljs", "4.3.0", "dist/exceljs.min.js"), Le = h3("mermaid", "9.2.2", "dist/mermaid.min.js"), K3 = h3("leaflet", "1.9.3", "dist/leaflet.js"), q5 = h3("@duckdb/duckdb-wasm", "1.24.0", "+esm");
var y4 = "https://cdn.observableusercontent.com/npm/", v3 = O2;
function Re(e) {
    v3 = e;
}
function Ce1(e) {
    return e == null ? v3 : $4(e);
}
async function ee2(e) {
    let [t, r] = await Promise.all([
        e(J3.resolve()),
        e.resolve(J3.resolve("dist/"))
    ]);
    return t({
        locateFile: (n)=>`${r}${n}`
    });
}
var T2 = class e {
    constructor(t){
        Object.defineProperties(this, {
            _db: {
                value: t
            }
        });
    }
    static async open(t) {
        let [r, n] = await Promise.all([
            ee2(v3),
            Promise.resolve(t).then(Z3)
        ]);
        return new e(new r.Database(n));
    }
    async query(t, r) {
        return await _t(this._db, t, r);
    }
    async queryRow(t, r) {
        return (await this.query(t, r))[0] || null;
    }
    async explain(t, r) {
        let n = await this.query(`EXPLAIN QUERY PLAN ${t}`, r);
        return E1("pre", {
            className: "observablehq--inspect"
        }, [
            X3(n.map((o)=>o.detail).join(`
`))
        ]);
    }
    async describeTables({ schema: t } = {}) {
        return this.query(`SELECT NULLIF(schema, 'main') AS schema, name FROM pragma_table_list() WHERE type = 'table'${t == null ? "" : " AND schema = ?"} AND name NOT LIKE 'sqlite_%' ORDER BY schema, name`, t == null ? [] : [
            t
        ]);
    }
    async describeColumns({ schema: t, table: r } = {}) {
        if (r == null) throw new Error("missing table");
        let n = await this.query(`SELECT name, type, "notnull" FROM pragma_table_info(?${t == null ? "" : ", ?"}) ORDER BY cid`, t == null ? [
            r
        ] : [
            r,
            t
        ]);
        if (!n.length) throw new Error(`table not found: ${r}`);
        return n.map(({ name: o, type: a, notnull: i })=>({
                name: o,
                type: Ft(a),
                databaseType: a,
                nullable: !i
            }));
    }
    async describe(t) {
        let r = await (t === void 0 ? this.query("SELECT name FROM sqlite_master WHERE type = 'table'") : this.query("SELECT * FROM pragma_table_info(?)", [
            t
        ]));
        if (!r.length) throw new Error("Not found");
        let { columns: n } = r;
        return E1("table", {
            value: r
        }, [
            E1("thead", [
                E1("tr", n.map((o)=>E1("th", [
                        X3(o)
                    ])))
            ]),
            E1("tbody", r.map((o)=>E1("tr", n.map((a)=>E1("td", [
                        X3(o[a])
                    ])))))
        ]);
    }
    async sql() {
        return this.query(...this.queryTag.apply(this, arguments));
    }
    queryTag(t, ...r) {
        return [
            t.join("?"),
            r
        ];
    }
};
Object.defineProperty(T2.prototype, "dialect", {
    value: "sqlite"
});
function Ft(e) {
    switch(e){
        case "NULL":
            return "null";
        case "INT":
        case "INTEGER":
        case "TINYINT":
        case "SMALLINT":
        case "MEDIUMINT":
        case "BIGINT":
        case "UNSIGNED BIG INT":
        case "INT2":
        case "INT8":
            return "integer";
        case "TEXT":
        case "CLOB":
            return "string";
        case "REAL":
        case "DOUBLE":
        case "DOUBLE PRECISION":
        case "FLOAT":
        case "NUMERIC":
            return "number";
        case "BLOB":
            return "buffer";
        case "DATE":
        case "DATETIME":
            return "string";
        default:
            return /^(?:(?:(?:VARYING|NATIVE) )?CHARACTER|(?:N|VAR|NVAR)CHAR)\(/.test(e) ? "string" : /^(?:DECIMAL|NUMERIC)\(/.test(e) ? "number" : "other";
    }
}
function Z3(e) {
    return typeof e == "string" ? fetch(e).then(Z3) : e instanceof Response || e instanceof Blob ? e.arrayBuffer().then(Z3) : e instanceof ArrayBuffer ? new Uint8Array(e) : e;
}
async function _t(e, t, r) {
    let [n] = await e.exec(t, r);
    if (!n) return [];
    let { columns: o, values: a } = n, i = a.map((s)=>Object.fromEntries(s.map((p, d)=>[
                o[d],
                p
            ])));
    return i.columns = o, i;
}
function E1(e, t, r) {
    arguments.length === 2 && (r = t, t = void 0);
    let n = document.createElement(e);
    if (t !== void 0) for(let o in t)n[o] = t[o];
    if (r !== void 0) for (let o of r)n.appendChild(o);
    return n;
}
function X3(e) {
    return document.createTextNode(e);
}
function O3(e) {
    return e && typeof e.toArrowBuffer == "function";
}
function N2(e) {
    return e && typeof e.getChild == "function" && typeof e.toArray == "function" && e.schema && Array.isArray(e.schema.fields);
}
function te2(e) {
    return e.schema.fields.map(Ut);
}
function Ut(e) {
    return {
        name: e.name,
        type: Vt(e.type),
        nullable: e.nullable,
        databaseType: String(e.type)
    };
}
function Vt(e) {
    switch(e.typeId){
        case 2:
            return "integer";
        case 3:
        case 7:
            return "number";
        case 4:
        case 15:
            return "buffer";
        case 5:
            return "string";
        case 6:
            return "boolean";
        case 8:
        case 9:
        case 10:
            return "date";
        case 12:
        case 16:
            return "array";
        case 13:
        case 14:
            return "object";
        case 11:
        case 17:
        default:
            return "other";
    }
}
async function D3() {
    return await import(`${y4}${F4.resolve()}`);
}
var re2, S3 = class e {
    constructor(t){
        Object.defineProperties(this, {
            _db: {
                value: t
            }
        });
    }
    async queryStream(t, r) {
        let n = await this._db.connect(), o, a;
        try {
            if (r?.length > 0 ? o = await (await n.prepare(t)).send(...r) : o = await n.send(t), a = await o.next(), a.done) throw new Error("missing first batch");
        } catch (i) {
            throw await n.close(), i;
        }
        return {
            schema: te2(a.value),
            async *readRows () {
                try {
                    for(; !a.done;)yield a.value.toArray(), a = await o.next();
                } finally{
                    await n.close();
                }
            }
        };
    }
    async query(t, r) {
        let n = await this.queryStream(t, r), o = [];
        for await (let a of n.readRows())for (let i of a)o.push(i);
        return o.schema = n.schema, o;
    }
    async queryRow(t, r) {
        let o = (await this.queryStream(t, r)).readRows();
        try {
            let { done: a, value: i } = await o.next();
            return a || !i.length ? null : i[0];
        } finally{
            await o.return();
        }
    }
    async sql(t, ...r) {
        return await this.query(t.join("?"), r);
    }
    queryTag(t, ...r) {
        return [
            t.join("?"),
            r
        ];
    }
    escape(t) {
        return `"${t}"`;
    }
    async describeTables() {
        return (await this.query("SHOW TABLES")).map(({ name: r })=>({
                name: r
            }));
    }
    async describeColumns({ table: t } = {}) {
        return (await this.query(`DESCRIBE ${this.escape(t)}`)).map(({ column_name: n, column_type: o, null: a })=>({
                name: n,
                type: Gt(o),
                nullable: a !== "NO",
                databaseType: o
            }));
    }
    static async of(t = {}, r = {}) {
        let n = await Qt();
        return r.query?.castTimestampToDate === void 0 && (r = {
            ...r,
            query: {
                ...r.query,
                castTimestampToDate: !0
            }
        }), r.query?.castBigIntToDouble === void 0 && (r = {
            ...r,
            query: {
                ...r.query,
                castBigIntToDouble: !0
            }
        }), await n.open(r), await Promise.all(Object.entries(t).map(async ([o, a])=>{
            if (a instanceof w4) await ke(n, o, a);
            else if (N2(a)) await _2(n, o, a);
            else if (Array.isArray(a)) await Ie(n, o, a);
            else if (O3(a)) await zt(n, o, a);
            else if ("data" in a) {
                let { data: i, ...s } = a;
                N2(i) ? await _2(n, o, i, s) : await Ie(n, o, i, s);
            } else if ("file" in a) {
                let { file: i, ...s } = a;
                await ke(n, o, i, s);
            } else throw new Error(`invalid source: ${a}`);
        })), new e(n);
    }
};
Object.defineProperty(S3.prototype, "dialect", {
    value: "duckdb"
});
async function ke(e, t, r, n) {
    let o = await r.url();
    if (o.startsWith("blob:")) {
        let i = await r.arrayBuffer();
        await e.registerFileBuffer(r.name, new Uint8Array(i));
    } else await e.registerFileURL(r.name, new URL(o, location).href, 4);
    let a = await e.connect();
    try {
        switch(r.mimeType){
            case "text/csv":
            case "text/tab-separated-values":
                return await a.insertCSVFromPath(r.name, {
                    name: t,
                    schema: "main",
                    ...n
                }).catch(async (i)=>{
                    if (i.toString().includes("Could not convert")) return await Wt(a, r, t);
                    throw i;
                });
            case "application/json":
                return await a.insertJSONFromPath(r.name, {
                    name: t,
                    schema: "main",
                    ...n
                });
            default:
                if (/\.arrow$/i.test(r.name)) {
                    let i = new Uint8Array(await r.arrayBuffer());
                    return await a.insertArrowFromIPCStream(i, {
                        name: t,
                        schema: "main",
                        ...n
                    });
                }
                if (/\.parquet$/i.test(r.name)) return await a.query(`CREATE VIEW '${t}' AS SELECT * FROM parquet_scan('${r.name}')`);
                throw new Error(`unknown file type: ${r.mimeType}`);
        }
    } finally{
        await a.close();
    }
}
async function Wt(e, t, r) {
    return await (await e.prepare(`CREATE TABLE '${r}' AS SELECT * FROM read_csv_auto(?, ALL_VARCHAR=TRUE)`)).send(t.name);
}
async function _2(e, t, r, n) {
    let o = await e.connect();
    try {
        await o.insertArrowTable(r, {
            name: t,
            schema: "main",
            ...n
        });
    } finally{
        await o.close();
    }
}
async function zt(e, t, r) {
    let o = (await D3()).tableFromIPC(r.toArrowBuffer());
    return await _2(e, t, o);
}
async function Ie(e, t, r, n) {
    let a = (await D3()).tableFromJSON(r);
    return await _2(e, t, a, n);
}
async function Ht() {
    let e = await import(`${y4}${q5.resolve()}`), t = await e.selectBundle({
        mvp: {
            mainModule: `${y4}${q5.resolve("dist/duckdb-mvp.wasm")}`,
            mainWorker: `${y4}${q5.resolve("dist/duckdb-browser-mvp.worker.js")}`
        },
        eh: {
            mainModule: `${y4}${q5.resolve("dist/duckdb-eh.wasm")}`,
            mainWorker: `${y4}${q5.resolve("dist/duckdb-browser-eh.worker.js")}`
        }
    }), r = new e.ConsoleLogger;
    return {
        module: e,
        bundle: t,
        logger: r
    };
}
async function Qt() {
    re2 === void 0 && (re2 = Ht());
    let { module: e, bundle: t, logger: r } = await re2, n = await e.createWorker(t.mainWorker), o = new e.AsyncDuckDB(r, n);
    return await o.instantiate(t.mainModule), o;
}
function Gt(e) {
    switch(e){
        case "BIGINT":
        case "HUGEINT":
        case "UBIGINT":
            return "bigint";
        case "DOUBLE":
        case "REAL":
        case "FLOAT":
            return "number";
        case "INTEGER":
        case "SMALLINT":
        case "TINYINT":
        case "USMALLINT":
        case "UINTEGER":
        case "UTINYINT":
            return "integer";
        case "BOOLEAN":
            return "boolean";
        case "DATE":
        case "TIMESTAMP":
        case "TIMESTAMP WITH TIME ZONE":
            return "date";
        case "VARCHAR":
        case "UUID":
            return "string";
        default:
            return /^DECIMAL\(/.test(e) ? "integer" : "other";
    }
}
var oe3 = 20;
function Be(e, t) {
    return e && (typeof e.sql == "function" || typeof e.queryTag == "function" && (typeof e.query == "function" || typeof e.queryStream == "function")) && (t !== "table" || typeof e.describeColumns == "function") && e !== ie2;
}
function $6(e) {
    return Array.isArray(e) && (Fe1(e.schema) || _e3(e.columns) || Kt(e) || Ue(e) || Ve(e)) || We(e);
}
function Kt(e) {
    let t = Math.min(oe3, e.length);
    for(let r = 0; r < t; ++r){
        let n = e[r];
        if (n === null || typeof n != "object") return !1;
    }
    return t > 0 && Xt(e[0]);
}
function Xt(e) {
    for(let t in e)return !0;
    return !1;
}
function Fe1(e) {
    return Array.isArray(e) && e.every(Zt);
}
function _e3(e) {
    return Array.isArray(e) && e.every((t)=>typeof t == "string");
}
function Zt(e) {
    return e && typeof e.name == "string" && typeof e.type == "string";
}
function ae3(e) {
    return We(e) || Ue(e) || Ve(e);
}
function Ue(e) {
    let t = Math.min(oe3, e.length);
    if (!(t > 0)) return !1;
    let r, n = !1;
    for(let o = 0; o < t; ++o){
        let a = e[o];
        if (a == null) continue;
        let i = typeof a;
        if (r === void 0) switch(i){
            case "number":
            case "boolean":
            case "string":
            case "bigint":
                r = i;
                break;
            default:
                return !1;
        }
        else if (i !== r) return !1;
        n = !0;
    }
    return n;
}
function Ve(e) {
    let t = Math.min(oe3, e.length);
    if (!(t > 0)) return !1;
    let r = !1;
    for(let n = 0; n < t; ++n){
        let o = e[n];
        if (o != null) {
            if (!(o instanceof Date)) return !1;
            r = !0;
        }
    }
    return r;
}
function We(e) {
    return e instanceof Int8Array || e instanceof Int16Array || e instanceof Int32Array || e instanceof Uint8Array || e instanceof Uint8ClampedArray || e instanceof Uint16Array || e instanceof Uint32Array || e instanceof Float32Array || e instanceof Float64Array;
}
var ie2 = Object.assign(async (e, t, r, n)=>{
    if (e = await ze(await e, n), Be(e)) return De(e, Qe(t, e), r);
    if ($6(e)) return Ke(e, t);
    throw e ? new Error("invalid data source") : new Error("missing data source");
}, {
    sql (e, t, r) {
        return async function() {
            return De(await He(await e, r), arguments, t);
        };
    }
});
function se2(e) {
    let t = new WeakMap;
    return (r, n)=>{
        if (!r || typeof r != "object") throw new Error("invalid data source");
        let o = t.get(r);
        return (!o || $6(r) && r.length !== o._numRows) && (o = e(r, n), o._numRows = r.length, t.set(r, o)), o;
    };
}
var tr = se2(async (e)=>{
    if (e instanceof w4) {
        switch(e.mimeType){
            case "text/csv":
                return e.csv({
                    typed: "auto"
                });
            case "text/tab-separated-values":
                return e.tsv({
                    typed: "auto"
                });
            case "application/json":
                return e.json();
        }
        throw new Error(`unsupported file type: ${e.mimeType}`);
    }
    return e;
}), ze = se2(async (e, t)=>{
    if (e instanceof w4) {
        switch(e.mimeType){
            case "text/csv":
                return e.csv();
            case "text/tab-separated-values":
                return e.tsv();
            case "application/json":
                return e.json();
            case "application/x-sqlite3":
                return e.sqlite();
        }
        if (/\.(arrow|parquet)$/i.test(e.name)) return R3(e, t);
        throw new Error(`unsupported file type: ${e.mimeType}`);
    }
    return N2(e) || O3(e) ? R3(e, t) : $6(e) && ae3(e) ? Array.from(e, (r)=>({
            value: r
        })) : e;
}), He = se2(async (e, t)=>{
    if (e instanceof w4) {
        switch(e.mimeType){
            case "text/csv":
            case "text/tab-separated-values":
            case "application/json":
                return R3(e, t);
            case "application/x-sqlite3":
                return e.sqlite();
        }
        if (/\.(arrow|parquet)$/i.test(e.name)) return R3(e, t);
        throw new Error(`unsupported file type: ${e.mimeType}`);
    }
    return $6(e) ? R3(await rr1(e, t), t) : N2(e) || O3(e) ? R3(e, t) : e;
});
async function rr1(e, t) {
    let r = await D3();
    return ae3(e) ? r.tableFromArrays({
        [t]: e
    }) : r.tableFromJSON(e);
}
function R3(e, t = e instanceof w4 ? nr(e) : "__table") {
    return S3.of({
        [t]: e
    });
}
function nr(e) {
    return e.name.replace(/@\d+(?=\.|$)/, "").replace(/\.\w+$/, "");
}
async function De(e, t, r) {
    if (!e) throw new Error("missing data source");
    if (typeof e.queryTag == "function") {
        let n = new AbortController, o = {
            signal: n.signal
        };
        if (r.then(()=>n.abort("invalidated")), typeof e.queryStream == "function") return or(e.queryStream(...e.queryTag.apply(e, t), o));
        if (typeof e.query == "function") return e.query(...e.queryTag.apply(e, t), o);
    }
    if (typeof e.sql == "function") return e.sql.apply(e, t);
    throw new Error("source does not implement query, queryStream, or sql");
}
async function* or(e) {
    let t = performance.now(), r = await e, n = [];
    n.done = !1, n.error = null, n.schema = r.schema;
    try {
        for await (let o of r.readRows()){
            performance.now() - t > 150 && n.length > 0 && (yield n, t = performance.now());
            for (let a of o)n.push(a);
        }
        n.done = !0, yield n;
    } catch (o) {
        n.error = o, yield n;
    }
}
function Qe(e, t) {
    let r = typeof t.escape == "function" ? t.escape : (c)=>c, { select: n, from: o, filter: a, sort: i, slice: s } = e;
    if (!o.table) throw new Error("missing from table");
    if (n.columns && n.columns.length === 0) throw new Error("at least one column must be selected");
    let p = new Map(e.names?.map(({ column: c, name: u })=>[
            c,
            u
        ])), l = [
        [
            `SELECT ${n.columns ? n.columns.map((c)=>{
                let u = p.get(c);
                return u ? `${r(c)} AS ${r(u)}` : r(c);
            }).join(", ") : "*"} FROM ${ar(o.table, r)}`
        ]
    ];
    for(let c = 0; c < a.length; ++c)b5(c ? `
AND ` : `
WHERE `, l), ir(a[c], l, r);
    for(let c = 0; c < i.length; ++c)b5(c ? ", " : `
ORDER BY `, l), $e(i[c], l, r);
    if (t.dialect === "mssql" || t.dialect === "oracle") {
        if (s.to !== null || s.from !== null) {
            if (!i.length) {
                if (!n.columns) throw new Error("at least one column must be explicitly specified. Received '*'.");
                b5(`
ORDER BY `, l), $e({
                    column: n.columns[0],
                    direction: "ASC"
                }, l, r);
            }
            b5(`
OFFSET ${s.from || 0} ROWS`, l), b5(`
FETCH NEXT ${s.to !== null ? s.to - (s.from || 0) : 1e9} ROWS ONLY`, l);
        }
    } else (s.to !== null || s.from !== null) && b5(`
LIMIT ${s.to !== null ? s.to - (s.from || 0) : 1e9}`, l), s.from !== null && b5(` OFFSET ${s.from}`, l);
    return l;
}
function ar(e, t) {
    if (typeof e == "object") {
        let r = "";
        return e.database != null && (r += t(e.database) + "."), e.schema != null && (r += t(e.schema) + "."), r += t(e.table), r;
    } else return t(e);
}
function b5(e, t) {
    let r = t[0];
    r[r.length - 1] += e;
}
function $e({ column: e, direction: t }, r, n) {
    b5(`${n(e)} ${t.toUpperCase()}`, r);
}
function ir({ type: e, operands: t }, r, n) {
    if (t.length < 1) throw new Error("Invalid operand length");
    if (t.length === 1 || e === "v" || e === "nv") switch(L3(t[0], r, n), e){
        case "n":
        case "nv":
            b5(" IS NULL", r);
            return;
        case "nn":
        case "v":
            b5(" IS NOT NULL", r);
            return;
        default:
            throw new Error("Invalid filter operation");
    }
    if (t.length === 2 && ![
        "in",
        "nin"
    ].includes(e)) if ([
        "c",
        "nc"
    ].includes(e)) {
        switch(L3(t[0], r, n), e){
            case "c":
                b5(" LIKE ", r);
                break;
            case "nc":
                b5(" NOT LIKE ", r);
                break;
        }
        L3(cr(t[1]), r, n);
        return;
    } else {
        switch(L3(t[0], r, n), e){
            case "eq":
                b5(" = ", r);
                break;
            case "ne":
                b5(" <> ", r);
                break;
            case "gt":
                b5(" > ", r);
                break;
            case "lt":
                b5(" < ", r);
                break;
            case "gte":
                b5(" >= ", r);
                break;
            case "lte":
                b5(" <= ", r);
                break;
            default:
                throw new Error("Invalid filter operation");
        }
        L3(t[1], r, n);
        return;
    }
    switch(L3(t[0], r, n), e){
        case "in":
            b5(" IN (", r);
            break;
        case "nin":
            b5(" NOT IN (", r);
            break;
        default:
            throw new Error("Invalid filter operation");
    }
    sr(t.slice(1), r), b5(")", r);
}
function L3(e, t, r) {
    e.type === "column" ? b5(r(e.value), t) : (t.push(e.value), t[0].push(""));
}
function sr(e, t) {
    let r = !0;
    for (let n of e)r ? r = !1 : b5(",", t), t.push(n.value), t[0].push("");
}
function cr(e) {
    return {
        ...e,
        value: `%${e.value}%`
    };
}
function Ge(e, t) {
    return (e == null || !(e >= e)) - (t == null || !(t >= t));
}
function lr(e, t) {
    return Ge(e, t) || (e < t ? -1 : e > t ? 1 : 0);
}
function fr(e, t) {
    return Ge(e, t) || (e > t ? -1 : e < t ? 1 : 0);
}
var ur = (e)=>typeof e == "number" && !Number.isNaN(e), mr = (e)=>Number.isInteger(e) && !Number.isNaN(e), dr = (e)=>typeof e == "string", pr = (e)=>typeof e == "boolean", wr = (e)=>typeof e == "bigint", hr = (e)=>e instanceof Date && !isNaN(e), br = (e)=>e instanceof ArrayBuffer, yr = (e)=>Array.isArray(e), vr = (e)=>typeof e == "object" && e !== null, xr = (e)=>e != null;
function ne2(e) {
    switch(e){
        case "string":
            return dr;
        case "bigint":
            return wr;
        case "boolean":
            return pr;
        case "number":
            return ur;
        case "integer":
            return mr;
        case "date":
            return hr;
        case "buffer":
            return br;
        case "array":
            return yr;
        case "object":
            return vr;
        case "other":
        default:
            return xr;
    }
}
var Ye1 = /^(([-+]\d{2})?\d{4}(-\d{2}(-\d{2}))|(\d{1,2})\/(\d{1,2})\/(\d{2,4}))([T ]\d{2}:\d{2}(:\d{2}(\.\d{3})?)?(Z|[-+]\d{2}:\d{2})?)?$/;
function gr(e, t) {
    switch(t){
        case "string":
            return typeof e == "string" || e == null ? e : String(e);
        case "boolean":
            if (typeof e == "string") {
                let r = e.trim().toLowerCase();
                return r === "true" ? !0 : r === "false" ? !1 : null;
            }
            return typeof e == "boolean" || e == null ? e : !!e;
        case "bigint":
            return typeof e == "bigint" || e == null ? e : Number.isInteger(typeof e == "string" && !e.trim() ? NaN : +e) ? BigInt(e) : void 0;
        case "integer":
        case "number":
            return typeof e == "number" ? e : e == null || typeof e == "string" && !e.trim() ? NaN : Number(e);
        case "date":
            {
                if (e instanceof Date || e == null) return e;
                if (typeof e == "number") return new Date(e);
                let r = String(e).trim();
                return typeof e == "string" && !r ? null : new Date(Ye1.test(r) ? r : NaN);
            }
        case "array":
        case "object":
        case "buffer":
        case "other":
            return e;
        default:
            throw new Error(`Unable to coerce to type: ${t}`);
    }
}
function Je(e) {
    let { columns: t } = e, { schema: r } = e;
    return Fe1(r) ? {
        schema: r,
        inferred: !1
    } : (r = V3(e, _e3(t) ? t : void 0), {
        schema: r,
        inferred: !0
    });
}
function Pe(e, t) {
    let r = e, { schema: n, inferred: o } = Je(e), a = new Map(n.map(({ name: i, type: s })=>[
            i,
            s
        ]));
    if (t.types) {
        for (let { name: i, type: s } of t.types){
            a.set(i, s), n === r.schema && (n = n.slice());
            let p = n.findIndex((d)=>d.name === i);
            p > -1 && (n[p] = {
                ...n[p],
                type: s
            });
        }
        e = e.map((i)=>U2(i, a, n));
    } else o && (e = e.map((i)=>U2(i, a, n)));
    return {
        source: e,
        schema: n
    };
}
function Me2(e, t) {
    if (!t.names) return e;
    let r = new Map(t.names.map((n)=>[
            n.column,
            n
        ]));
    return e.map((n)=>Object.fromEntries(Object.keys(n).map((o)=>[
                r.get(o)?.name ?? o,
                n[o]
            ])));
}
function Ke(e, t) {
    let r = new Map, n = e, o = Pe(e, t);
    e = o.source;
    let a = o.schema;
    if (t.derive) {
        let d = [];
        t.derive.map(({ name: c, value: u })=>{
            let f = [];
            Me2(e, t).map((m, x)=>{
                let P;
                try {
                    P = u(m);
                } catch ($t) {
                    f.push({
                        index: x,
                        error: $t
                    }), P = void 0;
                }
                d[x] ? d[x] = {
                    ...d[x],
                    [c]: P
                } : d.push({
                    [c]: P
                });
            }), f.length && r.set(c, f);
        });
        let l = Pe(d, t);
        e = e.map((c, u)=>({
                ...c,
                ...l.source[u]
            })), a = [
            ...a,
            ...l.schema
        ];
    }
    for (let { type: d, operands: l } of t.filter){
        let [{ value: c }] = l, u = l.slice(1).map(({ value: f })=>f);
        switch(d){
            case "v":
                {
                    let [f] = u, m = ne2(f);
                    e = e.filter((x)=>m(x[c]));
                    break;
                }
            case "nv":
                {
                    let [f] = u, m = ne2(f);
                    e = e.filter((x)=>!m(x[c]));
                    break;
                }
            case "eq":
                {
                    let [f] = u;
                    if (f instanceof Date) {
                        let m = +f;
                        e = e.filter((x)=>+x[c] === m);
                    } else e = e.filter((m)=>m[c] === f);
                    break;
                }
            case "ne":
                {
                    let [f] = u;
                    e = e.filter((m)=>m[c] !== f);
                    break;
                }
            case "c":
                {
                    let [f] = u;
                    e = e.filter((m)=>typeof m[c] == "string" && m[c].includes(f));
                    break;
                }
            case "nc":
                {
                    let [f] = u;
                    e = e.filter((m)=>typeof m[c] == "string" && !m[c].includes(f));
                    break;
                }
            case "in":
                {
                    let f = new Set(u);
                    e = e.filter((m)=>f.has(m[c]));
                    break;
                }
            case "nin":
                {
                    let f = new Set(u);
                    e = e.filter((m)=>!f.has(m[c]));
                    break;
                }
            case "n":
                {
                    e = e.filter((f)=>f[c] == null);
                    break;
                }
            case "nn":
                {
                    e = e.filter((f)=>f[c] != null);
                    break;
                }
            case "lt":
                {
                    let [f] = u;
                    e = e.filter((m)=>m[c] < f);
                    break;
                }
            case "lte":
                {
                    let [f] = u;
                    e = e.filter((m)=>m[c] <= f);
                    break;
                }
            case "gt":
                {
                    let [f] = u;
                    e = e.filter((m)=>m[c] > f);
                    break;
                }
            case "gte":
                {
                    let [f] = u;
                    e = e.filter((m)=>m[c] >= f);
                    break;
                }
            default:
                throw new Error(`unknown filter type: ${d}`);
        }
    }
    for (let { column: d, direction: l } of _e2(t.sort)){
        let c = l === "desc" ? fr : lr;
        e === n && (e = e.slice()), e.sort((u, f)=>c(u[d], f[d]));
    }
    let { from: i, to: s } = t.slice;
    i = i == null ? 0 : Math.max(0, i), s = s == null ? 1 / 0 : Math.max(0, s), (i > 0 || s < 1 / 0) && (e = e.slice(Math.max(0, i), Math.max(0, s)));
    let p = a.slice();
    if (t.select.columns) {
        if (a) {
            let d = new Map(a.map((l)=>[
                    l.name,
                    l
                ]));
            a = t.select.columns.map((l)=>d.get(l));
        }
        e = e.map((d)=>Object.fromEntries(t.select.columns.map((l)=>[
                    l,
                    d[l]
                ])));
    }
    if (t.names) {
        let d = new Map(t.names.map((l)=>[
                l.column,
                l
            ]));
        a && (a = a.map((l)=>{
            let c = d.get(l.name);
            return {
                ...l,
                ...c ? {
                    name: c.name
                } : null
            };
        })), p && (p = p.map((l)=>{
            let c = d.get(l.name);
            return {
                ...l,
                ...c ? {
                    name: c.name
                } : null
            };
        })), e = Me2(e, t);
    }
    return e !== n && a && (e.schema = a), e.fullSchema = p, e.errors = r, e;
}
function U2(e, t, r) {
    let n = {};
    for (let o of r){
        let a = t.get(o.name), i = e[o.name];
        n[o.name] = a === "raw" ? i : gr(i, a);
    }
    return n;
}
function Ar() {
    return {
        boolean: 0,
        integer: 0,
        number: 0,
        date: 0,
        string: 0,
        array: 0,
        object: 0,
        bigint: 0,
        buffer: 0,
        defined: 0
    };
}
var Er = [
    "boolean",
    "integer",
    "number",
    "date",
    "bigint",
    "array",
    "object",
    "buffer"
];
function Tr(e) {
    let t = new Set;
    for (let r of e)if (r) for(let n in r)Object.prototype.hasOwnProperty.call(r, n) && t.add(n);
    return Array.from(t);
}
function V3(e, t = Tr(e)) {
    let r = [], o = e.slice(0, 100), a = {};
    for (let i of t){
        let s = a[i] = Ar();
        for (let l of o){
            let c = l[i];
            if (c == null) continue;
            let u = typeof c;
            if (u !== "string") ++s.defined, Array.isArray(c) ? ++s.array : c instanceof Date ? ++s.date : c instanceof ArrayBuffer ? ++s.buffer : u === "number" ? (++s.number, Number.isInteger(c) && ++s.integer) : u in s && ++s[u];
            else {
                if (c = c.trim(), !c) continue;
                ++s.defined, ++s.string, /^(true|false)$/i.test(c) ? ++s.boolean : c && !isNaN(c) ? (++s.number, Number.isInteger(+c) && ++s.integer) : Ye1.test(c) && ++s.date;
            }
        }
        let p = Math.max(1, s.defined * .9), d = $5(Er, (l)=>s[l] >= p ? s[l] : NaN) ?? (s.string >= p ? "string" : "other");
        r.push({
            name: i,
            type: d,
            inferred: d
        });
    }
    return r;
}
var W3 = class {
    constructor(t){
        Object.defineProperties(this, {
            _: {
                value: t
            },
            sheetNames: {
                value: t.worksheets.map((r)=>r.name),
                enumerable: !0
            }
        });
    }
    sheet(t, r) {
        let n = typeof t == "number" ? this.sheetNames[t] : this.sheetNames.includes(t += "") ? t : null;
        if (n == null) throw new Error(`Sheet not found: ${t}`);
        let o = this._.getWorksheet(n);
        return Nr(o, r);
    }
};
function Nr(e, { range: t, headers: r } = {}) {
    let [[n, o], [a, i]] = Sr(t, e), s = r ? e._rows[o++] : null, p = new Set([
        "#"
    ]);
    for(let l = n; l <= a; l++){
        let c = s ? Xe1(s.findCell(l + 1)) : null, u = c && c + "" || jr(l);
        for(; p.has(u);)u += "_";
        p.add(u);
    }
    p = new Array(n).concat(Array.from(p));
    let d = new Array(i - o + 1);
    for(let l = o; l <= i; l++){
        let c = d[l - o] = Object.create(null, {
            "#": {
                value: l + 1
            }
        }), u = e.getRow(l + 1);
        if (u.hasValues) for(let f = n; f <= a; f++){
            let m = Xe1(u.findCell(f + 1));
            m != null && (c[p[f + 1]] = m);
        }
    }
    return d.columns = p.filter(()=>!0), d;
}
function Xe1(e) {
    if (!e) return;
    let { value: t } = e;
    if (t && typeof t == "object" && !(t instanceof Date)) {
        if (t.formula || t.sharedFormula) return t.result && t.result.error ? NaN : t.result;
        if (t.richText) return Ze1(t);
        if (t.text) {
            let { text: r } = t;
            return r.richText && (r = Ze1(r)), t.hyperlink && t.hyperlink !== r ? `${t.hyperlink} ${r}` : r;
        }
        return t;
    }
    return t;
}
function Ze1(e) {
    return e.richText.map((t)=>t.text).join("");
}
function Sr(e = ":", { columnCount: t, rowCount: r }) {
    if (e += "", !e.match(/^[A-Z]*\d*:[A-Z]*\d*$/)) throw new Error("Malformed range specifier");
    let [[n = 0, o = 0], [a = t - 1, i = r - 1]] = e.split(":").map(qr);
    return [
        [
            n,
            o
        ],
        [
            a,
            i
        ]
    ];
}
function jr(e) {
    let t = "";
    e++;
    do t = String.fromCharCode(64 + (e % 26 || 26)) + t;
    while (e = Math.floor((e - 1) / 26))
    return t;
}
function qr(e) {
    let [, t, r] = e.match(/^([A-Z]*)(\d*)$/), n = 0;
    if (t) for(let o = 0; o < t.length; o++)n += Math.pow(26, t.length - o - 1) * (t.charCodeAt(o) - 64);
    return [
        n ? n - 1 : void 0,
        r ? +r - 1 : void 0
    ];
}
async function g3(e) {
    let t = await fetch(await e.url());
    if (!t.ok) throw new Error(`Unable to load file: ${e.name}`);
    return t;
}
function Ir(e, t) {
    let r = new Map(t.map(({ name: n, type: o })=>[
            n,
            o
        ]));
    return Object.assign(e.map((n)=>U2(n, r, t)), {
        schema: t
    });
}
async function et(e, t, { array: r = !1, typed: n = !1 } = {}) {
    let o = await e.text(), a = t === "	" ? r ? q2 : k2 : r ? Y2 : S2;
    if (n === "auto" && !r) {
        let i = a(o);
        return Ir(i, V3(i, i.columns));
    }
    return a(o, n && V2);
}
var j3 = class {
    constructor(t, r){
        Object.defineProperty(this, "name", {
            value: t,
            enumerable: !0
        }), r !== void 0 && Object.defineProperty(this, "mimeType", {
            value: r + "",
            enumerable: !0
        });
    }
    async blob() {
        return (await g3(this)).blob();
    }
    async arrayBuffer() {
        return (await g3(this)).arrayBuffer();
    }
    async text() {
        return (await g3(this)).text();
    }
    async json() {
        return (await g3(this)).json();
    }
    async stream() {
        return (await g3(this)).body;
    }
    async csv(t) {
        return et(this, ",", t);
    }
    async tsv(t) {
        return et(this, "	", t);
    }
    async image(t) {
        let r = await this.url();
        return new Promise((n, o)=>{
            let a = new Image;
            new URL(r, document.baseURI).origin !== new URL(location).origin && (a.crossOrigin = "anonymous"), Object.assign(a, t), a.onload = ()=>n(a), a.onerror = ()=>o(new Error(`Unable to load file: ${this.name}`)), a.src = r;
        });
    }
    async arrow({ version: t = 4 } = {}) {
        switch(t){
            case 4:
                {
                    let [r, n] = await Promise.all([
                        v3(I2.resolve()),
                        g3(this)
                    ]);
                    return r.Table.from(n);
                }
            case 9:
                {
                    let [r, n] = await Promise.all([
                        import(`${y4}${Se1.resolve()}`),
                        g3(this)
                    ]);
                    return r.tableFromIPC(n);
                }
            case 11:
                {
                    let [r, n] = await Promise.all([
                        import(`${y4}${F4.resolve()}`),
                        g3(this)
                    ]);
                    return r.tableFromIPC(n);
                }
            default:
                throw new Error(`unsupported arrow version: ${t}`);
        }
    }
    async sqlite() {
        return T2.open(g3(this));
    }
    async zip() {
        let [t, r] = await Promise.all([
            v3(ge2.resolve()),
            this.arrayBuffer()
        ]);
        return new ce2(await t.loadAsync(r));
    }
    async xml(t = "application/xml") {
        return new DOMParser().parseFromString(await this.text(), t);
    }
    async html() {
        return this.xml("text/html");
    }
    async xlsx() {
        let [t, r] = await Promise.all([
            v3(Oe.resolve()),
            this.arrayBuffer()
        ]);
        return new W3(await new t.Workbook().xlsx.load(r));
    }
}, w4 = class extends j3 {
    constructor(t, r, n){
        super(r, n), Object.defineProperty(this, "_url", {
            value: t
        });
    }
    async url() {
        return await this._url + "";
    }
};
function tt1(e) {
    throw new Error(`File not found: ${e}`);
}
var ce2 = class {
    constructor(t){
        Object.defineProperty(this, "_", {
            value: t
        }), this.filenames = Object.keys(t.files).filter((r)=>!t.files[r].dir);
    }
    file(t) {
        let r = this._.file(t += "");
        if (!r || r.dir) throw new Error(`file not found: ${t}`);
        return new le2(r);
    }
}, le2 = class extends j3 {
    constructor(t){
        super(t.name), Object.defineProperty(this, "_", {
            value: t
        }), Object.defineProperty(this, "_url", {
            writable: !0
        });
    }
    async url() {
        return this._url || (this._url = this.blob().then(URL.createObjectURL));
    }
    async blob() {
        return this._.async("blob");
    }
    async arrayBuffer() {
        return this._.async("arraybuffer");
    }
    async text() {
        return this._.async("text");
    }
    async json() {
        return JSON.parse(await this.text());
    }
};
var fe2 = {};
M2(fe2, {
    canvas: ()=>rt,
    context2d: ()=>nt1,
    download: ()=>ot,
    element: ()=>at,
    input: ()=>it1,
    range: ()=>st,
    select: ()=>ct,
    svg: ()=>lt,
    text: ()=>ft,
    uid: ()=>H4
});
function rt(e, t) {
    var r = document.createElement("canvas");
    return r.width = e, r.height = t, r;
}
function nt1(e, t, r) {
    r == null && (r = devicePixelRatio);
    var n = document.createElement("canvas");
    n.width = e * r, n.height = t * r, n.style.width = e + "px";
    var o = n.getContext("2d");
    return o.scale(r, r), o;
}
function ot(e, t = "untitled", r = "Save") {
    let n = document.createElement("a"), o = n.appendChild(document.createElement("button"));
    o.textContent = r, n.download = t;
    async function a() {
        await new Promise(requestAnimationFrame), URL.revokeObjectURL(n.href), n.removeAttribute("href"), o.textContent = r, o.disabled = !1;
    }
    return n.onclick = async (i)=>{
        if (o.disabled = !0, n.href) return a();
        o.textContent = "Saving\u2026";
        try {
            let s = await (typeof e == "function" ? e() : e);
            o.textContent = "Download", n.href = URL.createObjectURL(s);
        } catch  {
            o.textContent = r;
        }
        if (i.eventPhase) return a();
        o.disabled = !1;
    }, n;
}
var z3 = {
    math: "http://www.w3.org/1998/Math/MathML",
    svg: "http://www.w3.org/2000/svg",
    xhtml: "http://www.w3.org/1999/xhtml",
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/"
};
function at(e, t) {
    var r = e += "", n = r.indexOf(":"), o;
    n >= 0 && (r = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1));
    var a = z3.hasOwnProperty(r) ? document.createElementNS(z3[r], e) : document.createElement(e);
    if (t) for(var i in t)r = i, n = r.indexOf(":"), o = t[i], n >= 0 && (r = i.slice(0, n)) !== "xmlns" && (i = i.slice(n + 1)), z3.hasOwnProperty(r) ? a.setAttributeNS(z3[r], i, o) : a.setAttribute(i, o);
    return a;
}
function it1(e) {
    var t = document.createElement("input");
    return e != null && (t.type = e), t;
}
function st(e, t, r) {
    arguments.length === 1 && (t = e, e = null);
    var n = document.createElement("input");
    return n.min = e = e == null ? 0 : +e, n.max = t = t == null ? 1 : +t, n.step = r == null ? "any" : r = +r, n.type = "range", n;
}
function ct(e) {
    var t = document.createElement("select");
    return Array.prototype.forEach.call(e, function(r) {
        var n = document.createElement("option");
        n.value = n.textContent = r, t.appendChild(n);
    }), t;
}
function lt(e, t) {
    var r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    return r.setAttribute("viewBox", [
        0,
        0,
        e,
        t
    ]), r.setAttribute("width", e), r.setAttribute("height", t), r;
}
function ft(e) {
    return document.createTextNode(e);
}
var $r = 0;
function H4(e) {
    return new ut("O-" + (e == null ? "" : e + "-") + ++$r);
}
function ut(e) {
    this.id = e, this.href = new URL(`#${e}`, location) + "";
}
ut.prototype.toString = function() {
    return "url(" + this.href + ")";
};
var ue2 = {};
M2(ue2, {
    buffer: ()=>mt,
    text: ()=>dt,
    url: ()=>pt
});
function mt(e) {
    return new Promise(function(t, r) {
        var n = new FileReader;
        n.onload = function() {
            t(n.result);
        }, n.onerror = r, n.readAsArrayBuffer(e);
    });
}
function dt(e) {
    return new Promise(function(t, r) {
        var n = new FileReader;
        n.onload = function() {
            t(n.result);
        }, n.onerror = r, n.readAsText(e);
    });
}
function pt(e) {
    return new Promise(function(t, r) {
        var n = new FileReader;
        n.onload = function() {
            t(n.result);
        }, n.onerror = r, n.readAsDataURL(e);
    });
}
var me3 = {};
M2(me3, {
    disposable: ()=>Q3,
    filter: ()=>wt,
    input: ()=>bt,
    map: ()=>yt,
    observe: ()=>A2,
    queue: ()=>vt,
    range: ()=>xt,
    valueAt: ()=>gt,
    worker: ()=>At
});
function C2() {
    return this;
}
function Q3(e, t) {
    let r = !1;
    if (typeof t != "function") throw new Error("dispose is not a function");
    return {
        [Symbol.iterator]: C2,
        next: ()=>r ? {
                done: !0
            } : (r = !0, {
                done: !1,
                value: e
            }),
        return: ()=>(r = !0, t(e), {
                done: !0
            }),
        throw: ()=>({
                done: r = !0
            })
    };
}
function* wt(e, t) {
    for(var r, n = -1; !(r = e.next()).done;)t(r.value, ++n) && (yield r.value);
}
function A2(e) {
    let t = !1, r, n, o = e(a);
    if (o != null && typeof o != "function") throw new Error(typeof o.then == "function" ? "async initializers are not supported" : "initializer returned something, but not a dispose function");
    function a(s) {
        return n ? (n(s), n = null) : t = !0, r = s;
    }
    function i() {
        return {
            done: !1,
            value: t ? (t = !1, Promise.resolve(r)) : new Promise((s)=>n = s)
        };
    }
    return {
        [Symbol.iterator]: C2,
        throw: ()=>({
                done: !0
            }),
        return: ()=>(o?.(), {
                done: !0
            }),
        next: i
    };
}
function bt(e) {
    return A2(function(t) {
        var r = Pr(e), n = ht(e);
        function o() {
            t(ht(e));
        }
        return e.addEventListener(r, o), n !== void 0 && t(n), function() {
            e.removeEventListener(r, o);
        };
    });
}
function ht(e) {
    switch(e.type){
        case "range":
        case "number":
            return e.valueAsNumber;
        case "date":
            return e.valueAsDate;
        case "checkbox":
            return e.checked;
        case "file":
            return e.multiple ? e.files : e.files[0];
        case "select-multiple":
            return Array.from(e.selectedOptions, (t)=>t.value);
        default:
            return e.value;
    }
}
function Pr(e) {
    switch(e.type){
        case "button":
        case "submit":
        case "checkbox":
            return "click";
        case "file":
            return "change";
        default:
            return "input";
    }
}
function* yt(e, t) {
    for(var r, n = -1; !(r = e.next()).done;)yield t(r.value, ++n);
}
function vt(e) {
    let t, r = [], n = e(o);
    if (n != null && typeof n != "function") throw new Error(typeof n.then == "function" ? "async initializers are not supported" : "initializer returned something, but not a dispose function");
    function o(i) {
        return r.push(i), t && (t(r.shift()), t = null), i;
    }
    function a() {
        return {
            done: !1,
            value: r.length ? Promise.resolve(r.shift()) : new Promise((i)=>t = i)
        };
    }
    return {
        [Symbol.iterator]: C2,
        throw: ()=>({
                done: !0
            }),
        return: ()=>(n?.(), {
                done: !0
            }),
        next: a
    };
}
function* xt(e, t, r) {
    e = +e, t = +t, r = (o = arguments.length) < 2 ? (t = e, e = 0, 1) : o < 3 ? 1 : +r;
    for(var n = -1, o = Math.max(0, Math.ceil((t - e) / r)) | 0; ++n < o;)yield e + n * r;
}
function gt(e, t) {
    if (!(!isFinite(t = +t) || t < 0 || t !== t | 0)) {
        for(var r, n = -1; !(r = e.next()).done;)if (++n === t) return r.value;
    }
}
function At(e) {
    let t = URL.createObjectURL(new Blob([
        e
    ], {
        type: "text/javascript"
    })), r = new Worker(t);
    return Q3(r, ()=>{
        r.terminate(), URL.revokeObjectURL(t);
    });
}
function k4(e, t) {
    return function(r) {
        var n = r[0], o = [], a, i = null, s, p, d, l, c, u, f, m = -1;
        for(l = 1, c = arguments.length; l < c; ++l){
            if (a = arguments[l], a instanceof Node) o[++m] = a, n += "<!--o:" + m + "-->";
            else if (Array.isArray(a)) {
                for(u = 0, f = a.length; u < f; ++u)s = a[u], s instanceof Node ? (i === null && (o[++m] = i = document.createDocumentFragment(), n += "<!--o:" + m + "-->"), i.appendChild(s)) : (i = null, n += s);
                i = null;
            } else n += a;
            n += r[l];
        }
        if (i = e(n), ++m > 0) {
            for(p = new Array(m), d = document.createTreeWalker(i, NodeFilter.SHOW_COMMENT, null, !1); d.nextNode();)s = d.currentNode, /^o:/.test(s.nodeValue) && (p[+s.nodeValue.slice(2)] = s);
            for(l = 0; l < m; ++l)(s = p[l]) && s.parentNode.replaceChild(o[l], s);
        }
        return i.childNodes.length === 1 ? i.removeChild(i.firstChild) : i.nodeType === 11 ? ((s = t()).appendChild(i), s) : i;
    };
}
var Et = k4(function(e) {
    var t = document.createElement("template");
    return t.innerHTML = e.trim(), document.importNode(t.content, !0);
}, function() {
    return document.createElement("span");
});
async function Tt(e) {
    let t = await e(K3.resolve());
    if (!t._style) {
        let r = document.createElement("link");
        r.rel = "stylesheet", r.href = await e.resolve(K3.resolve("dist/leaflet.css")), t._style = document.head.appendChild(r);
    }
    return t;
}
function Nt(e) {
    return e(Ae.resolve()).then(function(t) {
        return k4(function(r) {
            var n = document.createElement("div");
            n.innerHTML = t(r, {
                langPrefix: ""
            }).trim();
            var o = n.querySelectorAll("pre code[class]");
            return o.length > 0 && e(B2.resolve()).then(function(a) {
                o.forEach(function(i) {
                    function s() {
                        a.highlightBlock(i), i.parentNode.classList.add("observablehq--md-pre");
                    }
                    a.getLanguage(i.className) ? s() : e(B2.resolve("async-languages/index.js")).then((p)=>{
                        if (p.has(i.className)) return e(B2.resolve("async-languages/" + p.get(i.className))).then((d)=>{
                            a.registerLanguage(i.className, d);
                        });
                    }).then(s, s);
                });
            }), n;
        }, function() {
            return document.createElement("div");
        });
    });
}
async function St(e) {
    let t = await e(Le.resolve());
    return t.initialize({
        securityLevel: "loose",
        theme: "neutral"
    }), function() {
        let n = document.createElement("div");
        return n.innerHTML = t.render(H4().id, String.raw.apply(String, arguments)), n.removeChild(n.firstChild);
    };
}
function jt(e) {
    let t;
    Object.defineProperties(this, {
        generator: {
            value: A2((r)=>void (t = r))
        },
        value: {
            get: ()=>e,
            set: (r)=>t(e = r)
        }
    }), e !== void 0 && t(e);
}
function* qt() {
    for(;;)yield Date.now();
}
var pe2 = {};
M2(pe2, {
    delay: ()=>Ot,
    tick: ()=>Lt,
    when: ()=>G3
});
function Ot(e, t) {
    return new Promise(function(r) {
        setTimeout(function() {
            r(t);
        }, e);
    });
}
var de3 = new Map;
function Mr(e, t) {
    var r = new Promise(function(n) {
        de3.delete(t);
        var o = t - e;
        if (!(o > 0)) throw new Error("invalid time");
        if (o > 2147483647) throw new Error("too long to wait");
        setTimeout(n, o);
    });
    return de3.set(t, r), r;
}
function G3(e, t) {
    var r;
    return (r = de3.get(e = +e)) ? r.then(()=>t) : (r = Date.now()) >= e ? Promise.resolve(t) : Mr(r, e).then(()=>t);
}
function Lt(e, t) {
    return G3(Math.ceil((Date.now() + 1) / e) * e, t);
}
function Rt(e, t) {
    if (/^(\w+:)|\/\//i.test(e)) return e;
    if (/^[.]{0,2}\//i.test(e)) return new URL(e, t ?? location).href;
    if (!e.length || /^[\s._]/.test(e) || /\s$/.test(e)) throw new Error("illegal name");
    return "https://unpkg.com/" + e;
}
var Ct = k4(function(e) {
    var t = document.createElementNS("http://www.w3.org/2000/svg", "g");
    return t.innerHTML = e.trim(), t;
}, function() {
    return document.createElementNS("http://www.w3.org/2000/svg", "g");
});
var Br = String.raw;
function Fr(e) {
    return new Promise(function(t, r) {
        var n = document.createElement("link");
        n.rel = "stylesheet", n.href = e, n.onerror = r, n.onload = t, document.head.appendChild(n);
    });
}
function kt(e) {
    return Promise.all([
        e(Y3.resolve()),
        e.resolve(Y3.resolve("dist/katex.min.css")).then(Fr)
    ]).then(function(t) {
        var r = t[0], n = o();
        function o(a) {
            return function() {
                var i = document.createElement("div");
                return r.render(Br.apply(String, arguments), i, a), i.removeChild(i.firstChild);
            };
        }
        return n.options = o, n.block = o({
            displayMode: !0
        }), n;
    });
}
async function It(e) {
    let [t, r, n] = await Promise.all([
        Ee2,
        Te1,
        Ne1
    ].map((o)=>e(o.resolve())));
    return n.register(t, r);
}
function Dt() {
    return A2(function(e) {
        var t = e(document.body.clientWidth);
        function r() {
            var n = document.body.clientWidth;
            n !== t && e(t = n);
        }
        return globalThis.addEventListener("resize", r), function() {
            globalThis.removeEventListener("resize", r);
        };
    });
}
var Vr = Object.assign(Object.defineProperties(function(t) {
    let r = Ce1(t);
    Object.defineProperties(this, Wr({
        FileAttachment: ()=>tt1,
        Mutable: ()=>jt,
        now: qt,
        width: Dt,
        dot: ()=>r(ye3.resolve()),
        htl: ()=>r(xe2.resolve()),
        html: ()=>Et,
        md: ()=>Nt(r),
        svg: ()=>Ct,
        tex: ()=>kt(r),
        _: ()=>r(ve2.resolve()),
        aq: ()=>r.alias({
                "apache-arrow": I2.resolve()
            })(je.resolve()),
        Arrow: ()=>r(I2.resolve()),
        d3: ()=>r(we1.resolve()),
        DuckDBClient: ()=>S3,
        Inputs: ()=>r(he2.resolve()).then((n)=>({
                    ...n,
                    file: n.fileOf(j3)
                })),
        L: ()=>Tt(r),
        mermaid: ()=>St(r),
        Plot: ()=>r(be2.resolve()),
        __query: ()=>ie2,
        require: ()=>r,
        resolve: ()=>Rt,
        SQLite: ()=>ee2(r),
        SQLiteDatabaseClient: ()=>T2,
        topojson: ()=>r(qe1.resolve()),
        vl: ()=>It(r),
        aapl: ()=>new w4("https://static.observableusercontent.com/files/3ccff97fd2d93da734e76829b2b066eafdaac6a1fafdec0faf6ebc443271cfc109d29e80dd217468fcb2aff1e6bffdc73f356cc48feb657f35378e6abbbb63b9").csv({
                typed: !0
            }),
        alphabet: ()=>new w4("https://static.observableusercontent.com/files/75d52e6c3130b1cae83cda89305e17b50f33e7420ef205587a135e8562bcfd22e483cf4fa2fb5df6dff66f9c5d19740be1cfaf47406286e2eb6574b49ffc685d").csv({
                typed: !0
            }),
        cars: ()=>new w4("https://static.observableusercontent.com/files/048ec3dfd528110c0665dfa363dd28bc516ffb7247231f3ab25005036717f5c4c232a5efc7bb74bc03037155cb72b1abe85a33d86eb9f1a336196030443be4f6").csv({
                typed: !0
            }),
        citywages: ()=>new w4("https://static.observableusercontent.com/files/39837ec5121fcc163131dbc2fe8c1a2e0b3423a5d1e96b5ce371e2ac2e20a290d78b71a4fb08b9fa6a0107776e17fb78af313b8ea70f4cc6648fad68ddf06f7a").csv({
                typed: !0
            }),
        diamonds: ()=>new w4("https://static.observableusercontent.com/files/87942b1f5d061a21fa4bb8f2162db44e3ef0f7391301f867ab5ba718b225a63091af20675f0bfe7f922db097b217b377135203a7eab34651e21a8d09f4e37252").csv({
                typed: !0
            }),
        flare: ()=>new w4("https://static.observableusercontent.com/files/a6b0d94a7f5828fd133765a934f4c9746d2010e2f342d335923991f31b14120de96b5cb4f160d509d8dc627f0107d7f5b5070d2516f01e4c862b5b4867533000").csv({
                typed: !0
            }),
        industries: ()=>new w4("https://static.observableusercontent.com/files/76f13741128340cc88798c0a0b7fa5a2df8370f57554000774ab8ee9ae785ffa2903010cad670d4939af3e9c17e5e18e7e05ed2b38b848ac2fc1a0066aa0005f").csv({
                typed: !0
            }),
        miserables: ()=>new w4("https://static.observableusercontent.com/files/31d904f6e21d42d4963ece9c8cc4fbd75efcbdc404bf511bc79906f0a1be68b5a01e935f65123670ed04e35ca8cae3c2b943f82bf8db49c5a67c85cbb58db052").json(),
        olympians: ()=>new w4("https://static.observableusercontent.com/files/31ca24545a0603dce099d10ee89ee5ae72d29fa55e8fc7c9ffb5ded87ac83060d80f1d9e21f4ae8eb04c1e8940b7287d179fe8060d887fb1f055f430e210007c").csv({
                typed: !0
            }),
        penguins: ()=>new w4("https://static.observableusercontent.com/files/715db1223e067f00500780077febc6cebbdd90c151d3d78317c802732252052ab0e367039872ab9c77d6ef99e5f55a0724b35ddc898a1c99cb14c31a379af80a").csv({
                typed: !0
            }),
        pizza: ()=>new w4("https://static.observableusercontent.com/files/c653108ab176088cacbb338eaf2344c4f5781681702bd6afb55697a3f91b511c6686ff469f3e3a27c75400001a2334dbd39a4499fe46b50a8b3c278b7d2f7fb5").csv({
                typed: !0
            }),
        weather: ()=>new w4("https://static.observableusercontent.com/files/693a46b22b33db0f042728700e0c73e836fa13d55446df89120682d55339c6db7cc9e574d3d73f24ecc9bc7eb9ac9a1e7e104a1ee52c00aab1e77eb102913c1f").csv({
                typed: !0
            }),
        DOM: fe2,
        Files: ue2,
        Generators: me3,
        Promises: pe2
    }));
}, {
    resolve: {
        get: ()=>v3.resolve,
        enumerable: !0,
        configurable: !0
    },
    require: {
        get: ()=>v3,
        set: Re,
        enumerable: !0,
        configurable: !0
    }
}), {
    resolveFrom: k3,
    requireFrom: $4
});
function Wr(e) {
    return Object.fromEntries(Object.entries(e).map(zr));
}
function zr([e, t]) {
    return [
        e,
        {
            value: t,
            writable: !0,
            enumerable: !0
        }
    ];
}
var o1 = new Vr, u = class n {
    document;
    module;
    library = o1;
    constructor(e, t){
        this.document = e, this.module = t;
    }
    static usingNewObservableRuntime(e) {
        return n.usingNewObservableRuntimeAndModule(e);
    }
    static usingNewObservableRuntimeAndModule(e) {
        let r = new V1().module();
        return new n(e, r);
    }
    static usingExistingObservableModule(e, t) {
        return new n(e, t);
    }
    observer(e) {
        let t = this.document.createElement("div"), r = this.document.getElementById(e);
        if (!r) throw new Error(`No element with id ${e} found.

        celine tried to find a DOM element with id="${e}" to attach an observer to because some cell with name "${e}" was declared,
        but it couldn't find one.

        Either:
        1) Annotate an element with id="${e}" in your HTML file. This is where the cell's current value will be displayed.
        2) Use celine.silent instead of celine.cell if you don't want to display the cell's current value anywhere.`);
        return r.parentNode.insertBefore(t, r), new I(t);
    }
    cell(e, t, r) {
        this._cell("visible", e, t, r);
    }
    silentCell(e, t, r) {
        this._cell("hidden", e, t, r);
    }
    _cell(e, t, r, i) {
        let l = this.module._scope.get(t) || this.module.variable(e === "visible" ? this.observer(t) : void 0), s = Array.isArray(r) ? r : [], a = Array.isArray(r) ? i : r;
        s && a ? l.define(t, s, a) : l.define(t, a);
    }
    async tex(e, ...t) {
        return (await o1.tex())(e, ...t);
    }
    async md(e, ...t) {
        return (await o1.md())(e, ...t);
    }
    viewof(e, t, r) {
        this._cell("visible", `viewof ${e}`, t, r), this._cell("hidden", e, [
            `viewof ${e}`
        ], (i)=>o1.Generators.input(i));
    }
    mutable(e, t) {
        let r = c3(t);
        return this.cell(e, r), r;
    }
    silentMutable(e, t) {
        let r = c3(t);
        return this.silentCell(e, r), r;
    }
};
function c3(n) {
    let e;
    return Object.defineProperty(o1.Generators.observe((t)=>{
        e = t, n !== void 0 && e(n);
    }), "value", {
        get: ()=>n,
        set: (t)=>{
            e(n = t);
        }
    });
}
function e(e) {
    const t = document.createElement("template");
    return t.innerHTML = e, document.importNode(t.content, !0);
}
function t(e) {
    const t = document.createElementNS("http://www.w3.org/2000/svg", "g");
    return t.innerHTML = e, t;
}
const r = Object.assign(oe4(e, (e)=>{
    if (null === e.firstChild) return null;
    if (e.firstChild === e.lastChild) return e.removeChild(e.firstChild);
    const t = document.createElement("span");
    return t.appendChild(e), t;
}), {
    fragment: oe4(e, (e)=>e)
}), n1 = Object.assign(oe4(t, (e)=>null === e.firstChild ? null : e.firstChild === e.lastChild ? e.removeChild(e.firstChild) : e), {
    fragment: oe4(t, (e)=>{
        const t = document.createDocumentFragment();
        for(; e.firstChild;)t.appendChild(e.firstChild);
        return t;
    })
}), v4 = 1, y5 = 2, A3 = 3, N3 = 4, L4 = 5, T3 = 6, S4 = 7, U3 = 8, $7 = 9, E2 = 10, M3 = 11, B3 = 12, O4 = 13, P4 = 14, R4 = 15, j4 = 16, q6 = 17, H5 = 18, X4 = 19, D4 = 20, F5 = 21, W4 = 22, Y4 = 23, I3 = 24, z4 = 25, V4 = 26, Z4 = 27, G4 = 28, J4 = 29, K4 = 128, Q4 = 1, te3 = "http://www.w3.org/2000/svg", re3 = "http://www.w3.org/1999/xlink", ne3 = "http://www.w3.org/XML/1998/namespace", ae4 = "http://www.w3.org/2000/xmlns/", se3 = new Map([
    "attributeName",
    "attributeType",
    "baseFrequency",
    "baseProfile",
    "calcMode",
    "clipPathUnits",
    "diffuseConstant",
    "edgeMode",
    "filterUnits",
    "glyphRef",
    "gradientTransform",
    "gradientUnits",
    "kernelMatrix",
    "kernelUnitLength",
    "keyPoints",
    "keySplines",
    "keyTimes",
    "lengthAdjust",
    "limitingConeAngle",
    "markerHeight",
    "markerUnits",
    "markerWidth",
    "maskContentUnits",
    "maskUnits",
    "numOctaves",
    "pathLength",
    "patternContentUnits",
    "patternTransform",
    "patternUnits",
    "pointsAtX",
    "pointsAtY",
    "pointsAtZ",
    "preserveAlpha",
    "preserveAspectRatio",
    "primitiveUnits",
    "refX",
    "refY",
    "repeatCount",
    "repeatDur",
    "requiredExtensions",
    "requiredFeatures",
    "specularConstant",
    "specularExponent",
    "spreadMethod",
    "startOffset",
    "stdDeviation",
    "stitchTiles",
    "surfaceScale",
    "systemLanguage",
    "tableValues",
    "targetX",
    "targetY",
    "textLength",
    "viewBox",
    "viewTarget",
    "xChannelSelector",
    "yChannelSelector",
    "zoomAndPan"
].map((e)=>[
        e.toLowerCase(),
        e
    ])), ie3 = new Map([
    [
        "xlink:actuate",
        re3
    ],
    [
        "xlink:arcrole",
        re3
    ],
    [
        "xlink:href",
        re3
    ],
    [
        "xlink:role",
        re3
    ],
    [
        "xlink:show",
        re3
    ],
    [
        "xlink:title",
        re3
    ],
    [
        "xlink:type",
        re3
    ],
    [
        "xml:lang",
        ne3
    ],
    [
        "xml:space",
        ne3
    ],
    [
        "xmlns",
        ae4
    ],
    [
        "xmlns:xlink",
        ae4
    ]
]);
function oe4(e, t) {
    return function({ raw: r }) {
        let n, a, s, i, o = 1, c = "", l = 0;
        for(let e = 0, t = arguments.length; e < t; ++e){
            const t = r[e];
            if (e > 0) {
                const n = arguments[e];
                switch(o){
                    case 26:
                        if (null != n) {
                            const e = `${n}`;
                            if (pe3(a)) c += e.replace(/[<]/g, ce3);
                            else {
                                if (new RegExp(`</${a}[\\s>/]`, "i").test(c.slice(-a.length - 2) + e)) throw new Error("unsafe raw text");
                                c += e;
                            }
                        }
                        break;
                    case 1:
                        null == n || (n instanceof Node || "string" != typeof n && n[Symbol.iterator] || /(?:^|>)$/.test(r[e - 1]) && /^(?:<|$)/.test(t) ? (c += "\x3c!--::" + e + "--\x3e", l |= K4) : c += `${n}`.replace(/[<&]/g, ce3));
                        break;
                    case 9:
                        {
                            let a;
                            if (o = B3, /^[\s>]/.test(t)) {
                                if (null == n || !1 === n) {
                                    c = c.slice(0, s - r[e - 1].length);
                                    break;
                                }
                                if (!0 === n || "" == (a = `${n}`)) {
                                    c += "''";
                                    break;
                                }
                                if ("style" === r[e - 1].slice(s, i) && ue3(n) || "function" == typeof n) {
                                    c += "::" + e, l |= Q4;
                                    break;
                                }
                            }
                            if (void 0 === a && (a = `${n}`), "" === a) throw new Error("unsafe unquoted empty string");
                            c += a.replace(/^['"]|[\s>&]/g, ce3);
                            break;
                        }
                    case 12:
                        c += `${n}`.replace(/[\s>&]/g, ce3);
                        break;
                    case 11:
                        c += `${n}`.replace(/['&]/g, ce3);
                        break;
                    case 10:
                        c += `${n}`.replace(/["&]/g, ce3);
                        break;
                    case 6:
                        if (ue3(n)) {
                            c += "::" + e + "=''", l |= Q4;
                            break;
                        }
                        throw new Error("invalid binding");
                    case 17:
                        break;
                    default:
                        throw new Error("invalid binding");
                }
            }
            for(let e = 0, r = t.length; e < r; ++e){
                const r = t.charCodeAt(e);
                switch(o){
                    case 1:
                        r === 60 && (o = y5);
                        break;
                    case 2:
                        r === 33 ? o = z4 : r === 47 ? o = A3 : le3(r) ? (n = e, a = void 0, o = N3, --e) : r === 63 ? (o = L4, --e) : (o = v4, --e);
                        break;
                    case 3:
                        le3(r) ? (o = N3, --e) : r === 62 ? o = v4 : (o = L4, --e);
                        break;
                    case 4:
                        fe3(r) ? (o = T3, a = ke1(t, n, e)) : r === 47 ? o = P4 : r === 62 && (a = ke1(t, n, e), o = de4(a) ? V4 : v4);
                        break;
                    case 6:
                        fe3(r) || (r === 47 || r === 62 ? (o = S4, --e) : r === 61 ? (o = U3, s = e + 1, i = void 0) : (o = U3, --e, s = e + 1, i = void 0));
                        break;
                    case 8:
                        fe3(r) || r === 47 || r === 62 ? (o = S4, --e, i = e) : r === 61 && (o = $7, i = e);
                        break;
                    case 7:
                        fe3(r) || (r === 47 ? o = P4 : r === 61 ? o = $7 : r === 62 ? o = de4(a) ? V4 : v4 : (o = U3, --e, s = e + 1, i = void 0));
                        break;
                    case 9:
                        fe3(r) || (r === 34 ? o = E2 : r === 39 ? o = M3 : r === 62 ? o = de4(a) ? V4 : v4 : (o = B3, --e));
                        break;
                    case 10:
                        r === 34 && (o = O4);
                        break;
                    case 11:
                        r === 39 && (o = O4);
                        break;
                    case 12:
                        fe3(r) ? o = T3 : r === 62 && (o = de4(a) ? V4 : v4);
                        break;
                    case 13:
                        fe3(r) ? o = T3 : r === 47 ? o = P4 : r === 62 ? o = de4(a) ? V4 : v4 : (o = T3, --e);
                        break;
                    case 14:
                        r === 62 ? o = v4 : (o = T3, --e);
                        break;
                    case 5:
                        r === 62 && (o = v4);
                        break;
                    case 15:
                        r === 45 ? o = j4 : r === 62 ? o = v4 : (o = q6, --e);
                        break;
                    case 16:
                        r === 45 ? o = Y4 : r === 62 ? o = v4 : (o = q6, --e);
                        break;
                    case 17:
                        r === 60 ? o = H5 : r === 45 && (o = W4);
                        break;
                    case 18:
                        r === 33 ? o = X4 : r !== 60 && (o = q6, --e);
                        break;
                    case 19:
                        r === 45 ? o = D4 : (o = q6, --e);
                        break;
                    case 20:
                        r === 45 ? o = F5 : (o = Y4, --e);
                        break;
                    case 21:
                        o = Y4, --e;
                        break;
                    case 22:
                        r === 45 ? o = Y4 : (o = q6, --e);
                        break;
                    case 23:
                        r === 62 ? o = v4 : r === 33 ? o = I3 : r !== 45 && (o = q6, --e);
                        break;
                    case 24:
                        r === 45 ? o = W4 : r === 62 ? o = v4 : (o = q6, --e);
                        break;
                    case 25:
                        r === 45 && t.charCodeAt(e + 1) === 45 ? (o = R4, ++e) : (o = L4, --e);
                        break;
                    case 26:
                        r === 60 && (o = Z4);
                        break;
                    case 27:
                        r === 47 ? o = G4 : (o = V4, --e);
                        break;
                    case 28:
                        le3(r) ? (n = e, o = J4, --e) : (o = V4, --e);
                        break;
                    case 29:
                        fe3(r) && a === ke1(t, n, e) ? o = T3 : r === 47 && a === ke1(t, n, e) ? o = P4 : r === 62 && a === ke1(t, n, e) ? o = v4 : le3(r) || (o = V4, --e);
                        break;
                    default:
                        o = void 0;
                }
            }
            c += t;
        }
        const f = e(c), u = document.createTreeWalker(f, l, null, !1), d = [];
        for(; u.nextNode();){
            const e = u.currentNode;
            switch(e.nodeType){
                case 1:
                    {
                        const t = e.attributes;
                        for(let r = 0, n = t.length; r < n; ++r){
                            const { name: a, value: s } = t[r];
                            if (/^::/.test(a)) {
                                const t = arguments[+a.slice(2)];
                                he3(e, a), --r, --n;
                                for(const r in t){
                                    const n = t[r];
                                    null == n || !1 === n || ("function" == typeof n ? e[r] = n : "style" === r && ue3(n) ? ge3(e[r], n) : be3(e, r, !0 === n ? "" : n));
                                }
                            } else if (/^::/.test(s)) {
                                const t = arguments[+s.slice(2)];
                                he3(e, a), --r, --n, "function" == typeof t ? e[a] = t : ge3(e[a], t);
                            }
                        }
                        break;
                    }
                case 8:
                    if (/^::/.test(e.data)) {
                        const t = e.parentNode, r = arguments[+e.data.slice(2)];
                        if (r instanceof Node) t.insertBefore(r, e);
                        else if ("string" != typeof r && r[Symbol.iterator]) if (r instanceof NodeList || r instanceof HTMLCollection) for(let n = r.length - 1, a = e; n >= 0; --n)a = t.insertBefore(r[n], a);
                        else for (const n of r)null != n && t.insertBefore(n instanceof Node ? n : document.createTextNode(n), e);
                        else t.insertBefore(document.createTextNode(r), e);
                        d.push(e);
                    }
            }
        }
        for (const e of d)e.parentNode.removeChild(e);
        return t(f);
    };
}
function ce3(e) {
    return `&#${e.charCodeAt(0).toString()};`;
}
function le3(e) {
    return 65 <= e && e <= 90 || 97 <= e && e <= 122;
}
function fe3(e) {
    return e === 9 || e === 10 || e === 12 || e === 32 || e === 13;
}
function ue3(e) {
    return e && e.toString === Object.prototype.toString;
}
function de4(e) {
    return "script" === e || "style" === e || pe3(e);
}
function pe3(e) {
    return "textarea" === e || "title" === e;
}
function ke1(e, t, r) {
    return e.slice(t, r).toLowerCase();
}
function be3(e, t, r) {
    e.namespaceURI === te3 && (t = t.toLowerCase(), t = se3.get(t) || t, ie3.has(t)) ? e.setAttributeNS(ie3.get(t), t, r) : e.setAttribute(t, r);
}
function he3(e, t) {
    e.namespaceURI === te3 && (t = t.toLowerCase(), t = se3.get(t) || t, ie3.has(t)) ? e.removeAttributeNS(ie3.get(t), t) : e.removeAttribute(t);
}
function ge3(e, t) {
    for(const r in t){
        const n = t[r];
        r.startsWith("--") ? e.setProperty(r, n) : e[r] = n;
    }
}
const mod = function() {
    return {
        html: r,
        svg: n1,
        default: null
    };
}();
class e1 extends Map {
    constructor(e, t = u1){
        if (super(), Object.defineProperties(this, {
            _intern: {
                value: new Map
            },
            _key: {
                value: t
            }
        }), null != e) for (const [t, r] of e)this.set(t, r);
    }
    get(e) {
        return super.get(r1(this, e));
    }
    has(e) {
        return super.has(r1(this, e));
    }
    set(e, t) {
        return super.set(n2(this, e), t);
    }
    delete(e) {
        return super.delete(s1(this, e));
    }
}
class t1 extends Set {
    constructor(e, t = u1){
        if (super(), Object.defineProperties(this, {
            _intern: {
                value: new Map
            },
            _key: {
                value: t
            }
        }), null != e) for (const t of e)this.add(t);
    }
    has(e) {
        return super.has(r1(this, e));
    }
    add(e) {
        return super.add(n2(this, e));
    }
    delete(e) {
        return super.delete(s1(this, e));
    }
}
function r1({ _intern: e, _key: t }, r) {
    const n = t(r);
    return e.has(n) ? e.get(n) : r;
}
function n2({ _intern: e, _key: t }, r) {
    const n = t(r);
    return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function s1({ _intern: e, _key: t }, r) {
    const n = t(r);
    return e.has(n) && (r = e.get(n), e.delete(n)), r;
}
function u1(e) {
    return null !== e && "object" == typeof e ? e.valueOf() : e;
}
function r2(t, n) {
    return null == t || null == n ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function o2(t, n) {
    return null == t || null == n ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function e2(t) {
    let n, e, i;
    function u(t, r, o = 0, f = t.length) {
        if (o < f) {
            if (0 !== n(r, r)) return f;
            do {
                const n = o + f >>> 1;
                e(t[n], r) < 0 ? o = n + 1 : f = n;
            }while (o < f)
        }
        return o;
    }
    return 2 !== t.length ? (n = r2, e = (n, o)=>r2(t(n), o), i = (n, r)=>t(n) - r) : (n = t === r2 || t === o2 ? t : f3, e = t, i = t), {
        left: u,
        center: function(t, n, r = 0, o = t.length) {
            const e = u(t, n, r, o - 1);
            return e > r && i(t[e - 1], n) > -i(t[e], n) ? e - 1 : e;
        },
        right: function(t, r, o = 0, f = t.length) {
            if (o < f) {
                if (0 !== n(r, r)) return f;
                do {
                    const n = o + f >>> 1;
                    e(t[n], r) <= 0 ? o = n + 1 : f = n;
                }while (o < f)
            }
            return o;
        }
    };
}
function f3() {
    return 0;
}
function i1(t) {
    return null === t ? NaN : +t;
}
const u2 = e2(r2), l = u2.right, c4 = u2.left, a = e2(i1).center;
const h4 = d3(M4), y6 = d3(function(t) {
    const n = M4(t);
    return (t, r, o, e, f)=>{
        n(t, r, (o <<= 2) + 0, (e <<= 2) + 0, f <<= 2), n(t, r, o + 1, e + 1, f), n(t, r, o + 2, e + 2, f), n(t, r, o + 3, e + 3, f);
    };
});
function d3(t) {
    return function(n, r, o = r) {
        if (!((r = +r) >= 0)) throw new RangeError("invalid rx");
        if (!((o = +o) >= 0)) throw new RangeError("invalid ry");
        let { data: e, width: f, height: i } = n;
        if (!((f = Math.floor(f)) >= 0)) throw new RangeError("invalid width");
        if (!((i = Math.floor(void 0 !== i ? i : e.length / f)) >= 0)) throw new RangeError("invalid height");
        if (!f || !i || !r && !o) return n;
        const u = r && t(r), l = o && t(o), c = e.slice();
        return u && l ? (p4(u, c, e, f, i), p4(u, e, c, f, i), p4(u, c, e, f, i), m3(l, e, c, f, i), m3(l, c, e, f, i), m3(l, e, c, f, i)) : u ? (p4(u, e, c, f, i), p4(u, c, e, f, i), p4(u, e, c, f, i)) : l && (m3(l, e, c, f, i), m3(l, c, e, f, i), m3(l, e, c, f, i)), n;
    };
}
function p4(t, n, r, o, e) {
    for(let f = 0, i = o * e; f < i;)t(n, r, f, f += o, 1);
}
function m3(t, n, r, o, e) {
    for(let f = 0, i = o * e; f < o; ++f)t(n, r, f, f + i, o);
}
function M4(t) {
    const n = Math.floor(t);
    if (n === t) return function(t) {
        const n = 2 * t + 1;
        return (r, o, e, f, i)=>{
            if (!((f -= i) >= e)) return;
            let u = t * o[e];
            const l = i * t;
            for(let t = e, n = e + l; t < n; t += i)u += o[Math.min(f, t)];
            for(let t = e, c = f; t <= c; t += i)u += o[Math.min(f, t + l)], r[t] = u / n, u -= o[Math.max(e, t - l)];
        };
    }(t);
    const r = t - n, o = 2 * t + 1;
    return (t, e, f, i, u)=>{
        if (!((i -= u) >= f)) return;
        let l = n * e[f];
        const c = u * n, a = c + u;
        for(let t = f, n = f + c; t < n; t += u)l += e[Math.min(i, t)];
        for(let n = f, s = i; n <= s; n += u)l += e[Math.min(i, n + c)], t[n] = (l + r * (e[Math.max(f, n - a)] + e[Math.min(i, n + a)])) / o, l -= e[Math.max(f, n - c)];
    };
}
function v5(t, n) {
    let r = 0;
    if (void 0 === n) for (let n of t)null != n && (n = +n) >= n && ++r;
    else {
        let o = -1;
        for (let e of t)null != (e = n(e, ++o, t)) && (e = +e) >= e && ++r;
    }
    return r;
}
function w5(t) {
    return 0 | t.length;
}
function g4(t) {
    return !(t > 0);
}
function A4(t) {
    return "object" != typeof t || "length" in t ? t : Array.from(t);
}
function b6(...t) {
    const n = "function" == typeof t[t.length - 1] && function(t) {
        return (n)=>t(...n);
    }(t.pop()), r = (t = t.map(A4)).map(w5), o = t.length - 1, e = new Array(o + 1).fill(0), f = [];
    if (o < 0 || r.some(g4)) return f;
    for(;;){
        f.push(e.map((n, r)=>t[r][n]));
        let i = o;
        for(; ++e[i] === r[i];){
            if (0 === i) return n ? f.map(n) : f;
            e[i--] = 0;
        }
    }
}
function x4(t, n) {
    var r = 0, o = 0;
    return Float64Array.from(t, void 0 === n ? (t)=>r += +t || 0 : (e)=>r += +n(e, o++, t) || 0);
}
function N4(t, n) {
    let r, o = 0, e = 0, f = 0;
    if (void 0 === n) for (let n of t)null != n && (n = +n) >= n && (r = n - e, e += r / ++o, f += r * (n - e));
    else {
        let i = -1;
        for (let u of t)null != (u = n(u, ++i, t)) && (u = +u) >= u && (r = u - e, e += r / ++o, f += r * (u - e));
    }
    if (o > 1) return f / (o - 1);
}
function E3(t, n) {
    const r = N4(t, n);
    return r ? Math.sqrt(r) : r;
}
function T4(t, n) {
    let r, o;
    if (void 0 === n) for (const n of t)null != n && (void 0 === r ? n >= n && (r = o = n) : (r > n && (r = n), o < n && (o = n)));
    else {
        let e = -1;
        for (let f of t)null != (f = n(f, ++e, t)) && (void 0 === r ? f >= f && (r = o = f) : (r > f && (r = f), o < f && (o = f)));
    }
    return [
        r,
        o
    ];
}
class F6 {
    constructor(){
        this._partials = new Float64Array(32), this._n = 0;
    }
    add(t) {
        const n = this._partials;
        let r = 0;
        for(let o = 0; o < this._n && o < 32; o++){
            const e = n[o], f = t + e, i = Math.abs(t) < Math.abs(e) ? t - (f - e) : e - (f - t);
            i && (n[r++] = i), t = f;
        }
        return n[r] = t, this._n = r + 1, this;
    }
    valueOf() {
        const t = this._partials;
        let n, r, o, e = this._n, f = 0;
        if (e > 0) {
            for(f = t[--e]; e > 0 && (n = f, r = t[--e], f = n + r, o = r - (f - n), !o););
            e > 0 && (o < 0 && t[e - 1] < 0 || o > 0 && t[e - 1] > 0) && (r = 2 * o, n = f + r, r == n - f && (f = n));
        }
        return f;
    }
}
function R5(t) {
    return t;
}
function q7(t, ...n) {
    return D5(t, R5, R5, n);
}
function I4(t, n, ...r) {
    return D5(t, R5, n, r);
}
function L5(t, n, ...r) {
    return D5(t, Array.from, n, r);
}
function D5(n, r, o, e) {
    return function n(f, i) {
        if (i >= e.length) return o(f);
        const u = new e1, l = e[i++];
        let c = -1;
        for (const t of f){
            const n = l(t, ++c, f), r = u.get(n);
            r ? r.push(t) : u.set(n, [
                t
            ]);
        }
        for (const [t, r] of u)u.set(t, n(r, i));
        return r(u);
    }(n, 0);
}
function G5(t, n) {
    return Array.from(n, (n)=>t[n]);
}
function H6(t, ...n) {
    if ("function" != typeof t[Symbol.iterator]) throw new TypeError("values is not iterable");
    t = Array.from(t);
    let [r] = n;
    if (r && 2 !== r.length || n.length > 1) {
        const o = Uint32Array.from(t, (t, n)=>n);
        return n.length > 1 ? (n = n.map((n)=>t.map(n)), o.sort((t, r)=>{
            for (const o of n){
                const n = K5(o[t], o[r]);
                if (n) return n;
            }
        })) : (r = t.map(r), o.sort((t, n)=>K5(r[t], r[n]))), G5(t, o);
    }
    return t.sort(J5(r));
}
function J5(t = r2) {
    if (t === r2) return K5;
    if ("function" != typeof t) throw new TypeError("compare is not a function");
    return (n, r)=>{
        const o = t(n, r);
        return o || 0 === o ? o : (0 === t(r, r)) - (0 === t(n, n));
    };
}
function K5(t, n) {
    return (null == t || !(t >= t)) - (null == n || !(n >= n)) || (t < n ? -1 : t > n ? 1 : 0);
}
function P5(t, n, o) {
    return (2 !== n.length ? H6(I4(t, n, o), ([t, n], [o, e])=>r2(n, e) || r2(t, o)) : H6(q7(t, o), ([t, o], [e, f])=>n(o, f) || r2(t, e))).map(([t])=>t);
}
Array.prototype.slice;
const W5 = Math.sqrt(50), X5 = Math.sqrt(10), Y5 = Math.sqrt(2);
function Z5(t, n, r) {
    const o = (n - t) / Math.max(0, r), e = Math.floor(Math.log10(o)), f = o / Math.pow(10, e), i = f >= W5 ? 10 : f >= X5 ? 5 : f >= Y5 ? 2 : 1;
    let u, l, c;
    return e < 0 ? (c = Math.pow(10, -e) / i, u = Math.round(t * c), l = Math.round(n * c), u / c < t && ++u, l / c > n && --l, c = -c) : (c = Math.pow(10, e) * i, u = Math.round(t / c), l = Math.round(n / c), u * c < t && ++u, l * c > n && --l), l < u && .5 <= r && r < 2 ? Z5(t, n, 2 * r) : [
        u,
        l,
        c
    ];
}
function $8(t, n, r) {
    if (!((r = +r) > 0)) return [];
    if ((t = +t) === (n = +n)) return [
        t
    ];
    const o = n < t, [e, f, i] = o ? Z5(n, t, r) : Z5(t, n, r);
    if (!(f >= e)) return [];
    const u = f - e + 1, l = new Array(u);
    if (o) if (i < 0) for(let t = 0; t < u; ++t)l[t] = (f - t) / -i;
    else for(let t = 0; t < u; ++t)l[t] = (f - t) * i;
    else if (i < 0) for(let t = 0; t < u; ++t)l[t] = (e + t) / -i;
    else for(let t = 0; t < u; ++t)l[t] = (e + t) * i;
    return l;
}
function tt2(t, n, r) {
    return Z5(t = +t, n = +n, r = +r)[2];
}
function rt1(t, n, r) {
    let o;
    for(;;){
        const e = tt2(t, n, r);
        if (e === o || 0 === e || !isFinite(e)) return [
            t,
            n
        ];
        e > 0 ? (t = Math.floor(t / e) * e, n = Math.ceil(n / e) * e) : e < 0 && (t = Math.ceil(t * e) / e, n = Math.floor(n * e) / e), o = e;
    }
}
function ot1(t) {
    return Math.max(1, Math.ceil(Math.log(v5(t)) / Math.LN2) + 1);
}
function ft1(t, n) {
    let r;
    if (void 0 === n) for (const n of t)null != n && (r < n || void 0 === r && n >= n) && (r = n);
    else {
        let o = -1;
        for (let e of t)null != (e = n(e, ++o, t)) && (r < e || void 0 === r && e >= e) && (r = e);
    }
    return r;
}
function it2(t, n) {
    let r, o = -1, e = -1;
    if (void 0 === n) for (const n of t)++e, null != n && (r < n || void 0 === r && n >= n) && (r = n, o = e);
    else for (let f of t)null != (f = n(f, ++e, t)) && (r < f || void 0 === r && f >= f) && (r = f, o = e);
    return o;
}
function ut1(t, n) {
    let r;
    if (void 0 === n) for (const n of t)null != n && (r > n || void 0 === r && n >= n) && (r = n);
    else {
        let o = -1;
        for (let e of t)null != (e = n(e, ++o, t)) && (r > e || void 0 === r && e >= e) && (r = e);
    }
    return r;
}
function lt1(t, n) {
    let r, o = -1, e = -1;
    if (void 0 === n) for (const n of t)++e, null != n && (r > n || void 0 === r && n >= n) && (r = n, o = e);
    else for (let f of t)null != (f = n(f, ++e, t)) && (r > f || void 0 === r && f >= f) && (r = f, o = e);
    return o;
}
function ct1(t, n, r = 0, o = 1 / 0, e) {
    if (n = Math.floor(n), r = Math.floor(Math.max(0, r)), o = Math.floor(Math.min(t.length - 1, o)), !(r <= n && n <= o)) return t;
    for(e = void 0 === e ? K5 : J5(e); o > r;){
        if (o - r > 600) {
            const f = o - r + 1, i = n - r + 1, u = Math.log(f), l = .5 * Math.exp(2 * u / 3), c = .5 * Math.sqrt(u * l * (f - l) / f) * (i - f / 2 < 0 ? -1 : 1);
            ct1(t, n, Math.max(r, Math.floor(n - i * l / f + c)), Math.min(o, Math.floor(n + (f - i) * l / f + c)), e);
        }
        const f = t[n];
        let i = r, u = o;
        for(at1(t, r, n), e(t[o], f) > 0 && at1(t, r, o); i < u;){
            for(at1(t, i, u), ++i, --u; e(t[i], f) < 0;)++i;
            for(; e(t[u], f) > 0;)--u;
        }
        0 === e(t[r], f) ? at1(t, r, u) : (++u, at1(t, u, o)), u <= n && (r = u + 1), n <= u && (o = u - 1);
    }
    return t;
}
function at1(t, n, r) {
    const o = t[n];
    t[n] = t[r], t[r] = o;
}
function st1(t, n = r2) {
    let o, e = !1;
    if (1 === n.length) {
        let f;
        for (const i of t){
            const t = n(i);
            (e ? r2(t, f) > 0 : 0 === r2(t, t)) && (o = i, f = t, e = !0);
        }
    } else for (const r of t)(e ? n(r, o) > 0 : 0 === n(r, r)) && (o = r, e = !0);
    return o;
}
function ht1(t, n, r) {
    if (t = Float64Array.from(function*(t, n) {
        if (void 0 === n) for (let n of t)null != n && (n = +n) >= n && (yield n);
        else {
            let r = -1;
            for (let o of t)null != (o = n(o, ++r, t)) && (o = +o) >= o && (yield o);
        }
    }(t, r)), (o = t.length) && !isNaN(n = +n)) {
        if (n <= 0 || o < 2) return ut1(t);
        if (n >= 1) return ft1(t);
        var o, e = (o - 1) * n, f = Math.floor(e), i = ft1(ct1(t, f).subarray(0, f + 1));
        return i + (ut1(t.subarray(f + 1)) - i) * (e - f);
    }
}
function pt1(t, n, r) {
    const o = v5(t), e = ht1(t, .75) - ht1(t, .25);
    return o && e ? Math.ceil((r - n) / (2 * e * Math.pow(o, -1 / 3))) : 1;
}
function mt1(t, n, r) {
    const o = v5(t), e = E3(t);
    return o && e ? Math.ceil((r - n) * Math.cbrt(o) / (3.49 * e)) : 1;
}
function Mt(t, n) {
    let r = 0, o = 0;
    if (void 0 === n) for (let n of t)null != n && (n = +n) >= n && (++r, o += n);
    else {
        let e = -1;
        for (let f of t)null != (f = n(f, ++e, t)) && (f = +f) >= f && (++r, o += f);
    }
    if (r) return o / r;
}
function vt1(t, n) {
    return ht1(t, .5, n);
}
function gt1(t) {
    return Array.from(function*(t) {
        for (const n of t)yield* n;
    }(t));
}
function At1(n, r) {
    const o = new e1;
    if (void 0 === r) for (let t of n)null != t && t >= t && o.set(t, (o.get(t) || 0) + 1);
    else {
        let t = -1;
        for (let e of n)null != (e = r(e, ++t, n)) && e >= e && o.set(e, (o.get(e) || 0) + 1);
    }
    let e, f = 0;
    for (const [t, n] of o)n > f && (f = n, e = t);
    return e;
}
function bt1(t, n = xt1) {
    const r = [];
    let o, e = !1;
    for (const f of t)e && r.push(n(o, f)), o = f, e = !0;
    return r;
}
function xt1(t, n) {
    return [
        t,
        n
    ];
}
function Nt1(t, n, r) {
    t = +t, n = +n, r = (e = arguments.length) < 2 ? (n = t, t = 0, 1) : e < 3 ? 1 : +r;
    for(var o = -1, e = 0 | Math.max(0, Math.ceil((n - t) / r)), f = new Array(e); ++o < e;)f[o] = t + o * r;
    return f;
}
function Et1(t, n = r2) {
    if ("function" != typeof t[Symbol.iterator]) throw new TypeError("values is not iterable");
    let o = Array.from(t);
    const e = new Float64Array(o.length);
    2 !== n.length && (o = o.map(n), n = r2);
    const f = (t, r)=>n(o[t], o[r]);
    let i, u;
    return (t = Uint32Array.from(o, (t, n)=>n)).sort(n === r2 ? (t, n)=>K5(o[t], o[n]) : J5(f)), t.forEach((t, n)=>{
        const r = f(t, void 0 === i ? t : i);
        r >= 0 ? ((void 0 === i || r > 0) && (i = t, u = n), e[t] = u) : e[t] = NaN;
    }), e;
}
function Tt1(t, n = r2) {
    let o, e = !1;
    if (1 === n.length) {
        let f;
        for (const i of t){
            const t = n(i);
            (e ? r2(t, f) < 0 : 0 === r2(t, t)) && (o = i, f = t, e = !0);
        }
    } else for (const r of t)(e ? n(r, o) < 0 : 0 === n(r, r)) && (o = r, e = !0);
    return o;
}
qt1(Math.random);
function qt1(t) {
    return function(n, r = 0, o = n.length) {
        let e = o - (r = +r);
        for(; e;){
            const o = t() * e-- | 0, f = n[e + r];
            n[e + r] = n[o + r], n[o + r] = f;
        }
        return n;
    };
}
function jt1(t, n) {
    let r = 0;
    if (void 0 === n) for (let n of t)(n = +n) && (r += n);
    else {
        let o = -1;
        for (let e of t)(e = +n(e, ++o, t)) && (r += e);
    }
    return r;
}
function Dt1(t) {
    if ("function" != typeof t[Symbol.iterator]) throw new TypeError("values is not iterable");
    return Array.from(t).reverse();
}
function t2(t) {
    return t;
}
var n3 = 1e-6;
function r3(t) {
    return "translate(" + t + ",0)";
}
function e3(t) {
    return "translate(0," + t + ")";
}
function i2(t) {
    return (n)=>+t(n);
}
function a1(t, n) {
    return n = Math.max(0, t.bandwidth() - 2 * n) / 2, t.round() && (n = Math.round(n)), (r)=>+t(r) + n;
}
function o3() {
    return !this.__axis;
}
function u3(u, c) {
    var l = [], s = null, f = null, d = 6, m = 6, h = 3, g = "undefined" != typeof window && window.devicePixelRatio > 1 ? 0 : .5, p = 1 === u || 4 === u ? -1 : 1, k = 4 === u || 2 === u ? "x" : "y", x = 1 === u || 3 === u ? r3 : e3;
    function y(r) {
        var e = null == s ? c.ticks ? c.ticks.apply(c, l) : c.domain() : s, y = null == f ? c.tickFormat ? c.tickFormat.apply(c, l) : t2 : f, A = Math.max(d, 0) + h, M = c.range(), v = +M[0] + g, w = +M[M.length - 1] + g, _ = (c.bandwidth ? a1 : i2)(c.copy(), g), F = r.selection ? r.selection() : r, V = F.selectAll(".domain").data([
            null
        ]), z = F.selectAll(".tick").data(e, c).order(), H = z.exit(), b = z.enter().append("g").attr("class", "tick"), C = z.select("line"), S = z.select("text");
        V = V.merge(V.enter().insert("path", ".tick").attr("class", "domain").attr("stroke", "currentColor")), z = z.merge(b), C = C.merge(b.append("line").attr("stroke", "currentColor").attr(k + "2", p * d)), S = S.merge(b.append("text").attr("fill", "currentColor").attr(k, p * A).attr("dy", 1 === u ? "0em" : 3 === u ? "0.71em" : "0.32em")), r !== F && (V = V.transition(r), z = z.transition(r), C = C.transition(r), S = S.transition(r), H = H.transition(r).attr("opacity", n3).attr("transform", function(t) {
            return isFinite(t = _(t)) ? x(t + g) : this.getAttribute("transform");
        }), b.attr("opacity", n3).attr("transform", function(t) {
            var n = this.parentNode.__axis;
            return x((n && isFinite(n = n(t)) ? n : _(t)) + g);
        })), H.remove(), V.attr("d", 4 === u || 2 === u ? m ? "M" + p * m + "," + v + "H" + g + "V" + w + "H" + p * m : "M" + g + "," + v + "V" + w : m ? "M" + v + "," + p * m + "V" + g + "H" + w + "V" + p * m : "M" + v + "," + g + "H" + w), z.attr("opacity", 1).attr("transform", function(t) {
            return x(_(t) + g);
        }), C.attr(k + "2", p * d), S.attr(k, p * A).text(y), F.filter(o3).attr("fill", "none").attr("font-size", 10).attr("font-family", "sans-serif").attr("text-anchor", 2 === u ? "start" : 4 === u ? "end" : "middle"), F.each(function() {
            this.__axis = _;
        });
    }
    return y.scale = function(t) {
        return arguments.length ? (c = t, y) : c;
    }, y.ticks = function() {
        return l = Array.from(arguments), y;
    }, y.tickArguments = function(t) {
        return arguments.length ? (l = null == t ? [] : Array.from(t), y) : l.slice();
    }, y.tickValues = function(t) {
        return arguments.length ? (s = null == t ? null : Array.from(t), y) : s && s.slice();
    }, y.tickFormat = function(t) {
        return arguments.length ? (f = t, y) : f;
    }, y.tickSize = function(t) {
        return arguments.length ? (d = m = +t, y) : d;
    }, y.tickSizeInner = function(t) {
        return arguments.length ? (d = +t, y) : d;
    }, y.tickSizeOuter = function(t) {
        return arguments.length ? (m = +t, y) : m;
    }, y.tickPadding = function(t) {
        return arguments.length ? (h = +t, y) : h;
    }, y.offset = function(t) {
        return arguments.length ? (g = +t, y) : g;
    }, y;
}
function s2(t) {
    return u3(3, t);
}
var n4 = {
    value: ()=>{}
};
function r4() {
    for(var n, r = 0, e = arguments.length, o = {}; r < e; ++r){
        if (!(n = arguments[r] + "") || n in o || /[\s.]/.test(n)) throw new Error("illegal type: " + n);
        o[n] = [];
    }
    return new t3(o);
}
function t3(n) {
    this._ = n;
}
function e4(n, r) {
    for(var t, e = 0, o = n.length; e < o; ++e)if ((t = n[e]).name === r) return t.value;
}
function o4(r, t, e) {
    for(var o = 0, i = r.length; o < i; ++o)if (r[o].name === t) {
        r[o] = n4, r = r.slice(0, o).concat(r.slice(o + 1));
        break;
    }
    return null != e && r.push({
        name: t,
        value: e
    }), r;
}
t3.prototype = r4.prototype = {
    constructor: t3,
    on: function(n, r) {
        var t, i, l = this._, a = (i = l, (n + "").trim().split(/^|\s+/).map(function(n) {
            var r = "", t = n.indexOf(".");
            if (t >= 0 && (r = n.slice(t + 1), n = n.slice(0, t)), n && !i.hasOwnProperty(n)) throw new Error("unknown type: " + n);
            return {
                type: n,
                name: r
            };
        })), f = -1, u = a.length;
        if (!(arguments.length < 2)) {
            if (null != r && "function" != typeof r) throw new Error("invalid callback: " + r);
            for(; ++f < u;)if (t = (n = a[f]).type) l[t] = o4(l[t], n.name, r);
            else if (null == r) for(t in l)l[t] = o4(l[t], n.name, null);
            return this;
        }
        for(; ++f < u;)if ((t = (n = a[f]).type) && (t = e4(l[t], n.name))) return t;
    },
    copy: function() {
        var n = {}, r = this._;
        for(var e in r)n[e] = r[e].slice();
        return new t3(n);
    },
    call: function(n, r) {
        if ((t = arguments.length - 2) > 0) for(var t, e, o = new Array(t), i = 0; i < t; ++i)o[i] = arguments[i + 2];
        if (!this._.hasOwnProperty(n)) throw new Error("unknown type: " + n);
        for(i = 0, t = (e = this._[n]).length; i < t; ++i)e[i].value.apply(r, o);
    },
    apply: function(n, r, t) {
        if (!this._.hasOwnProperty(n)) throw new Error("unknown type: " + n);
        for(var e = this._[n], o = 0, i = e.length; o < i; ++o)e[o].value.apply(r, t);
    }
};
var t4 = "http://www.w3.org/1999/xhtml", n5 = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: t4,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/"
};
function e5(t) {
    var e = t += "", r = e.indexOf(":");
    return r >= 0 && "xmlns" !== (e = t.slice(0, r)) && (t = t.slice(r + 1)), n5.hasOwnProperty(e) ? {
        space: n5[e],
        local: t
    } : t;
}
function r5(n) {
    return function() {
        var e = this.ownerDocument, r = this.namespaceURI;
        return r === t4 && e.documentElement.namespaceURI === t4 ? e.createElement(n) : e.createElementNS(r, n);
    };
}
function i3(t) {
    return function() {
        return this.ownerDocument.createElementNS(t.space, t.local);
    };
}
function o5(t) {
    var n = e5(t);
    return (n.local ? i3 : r5)(n);
}
function u4() {}
function s3(t) {
    return null == t ? u4 : function() {
        return this.querySelector(t);
    };
}
function c5(t) {
    return null == t ? [] : Array.isArray(t) ? t : Array.from(t);
}
function a2() {
    return [];
}
function l1(t) {
    return null == t ? a2 : function() {
        return this.querySelectorAll(t);
    };
}
function f4(t) {
    return function() {
        return this.matches(t);
    };
}
function h5(t) {
    return function(n) {
        return n.matches(t);
    };
}
var p5 = Array.prototype.find;
function _3() {
    return this.firstElementChild;
}
var d4 = Array.prototype.filter;
function y7() {
    return Array.from(this.children);
}
function v6(t) {
    return new Array(t.length);
}
function m4(t, n) {
    this.ownerDocument = t.ownerDocument, this.namespaceURI = t.namespaceURI, this._next = null, this._parent = t, this.__data__ = n;
}
function g5(t, n, e, r, i, o) {
    for(var u, s = 0, c = n.length, a = o.length; s < a; ++s)(u = n[s]) ? (u.__data__ = o[s], r[s] = u) : e[s] = new m4(t, o[s]);
    for(; s < c; ++s)(u = n[s]) && (i[s] = u);
}
function w6(t, n, e, r, i, o, u) {
    var s, c, a, l = new Map, f = n.length, h = o.length, p = new Array(f);
    for(s = 0; s < f; ++s)(c = n[s]) && (p[s] = a = u.call(c, c.__data__, s, n) + "", l.has(a) ? i[s] = c : l.set(a, c));
    for(s = 0; s < h; ++s)a = u.call(t, o[s], s, o) + "", (c = l.get(a)) ? (r[s] = c, c.__data__ = o[s], l.delete(a)) : e[s] = new m4(t, o[s]);
    for(s = 0; s < f; ++s)(c = n[s]) && l.get(p[s]) === c && (i[s] = c);
}
function A5(t) {
    return t.__data__;
}
function x5(t) {
    return "object" == typeof t && "length" in t ? t : Array.from(t);
}
function S5(t, n) {
    return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function b7(t) {
    return function() {
        this.removeAttribute(t);
    };
}
function E4(t) {
    return function() {
        this.removeAttributeNS(t.space, t.local);
    };
}
function N5(t, n) {
    return function() {
        this.setAttribute(t, n);
    };
}
function C3(t, n) {
    return function() {
        this.setAttributeNS(t.space, t.local, n);
    };
}
function L6(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        null == e ? this.removeAttribute(t) : this.setAttribute(t, e);
    };
}
function B4(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        null == e ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, e);
    };
}
function P6(t) {
    return t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView;
}
function T5(t) {
    return function() {
        this.style.removeProperty(t);
    };
}
function q8(t, n, e) {
    return function() {
        this.style.setProperty(t, n, e);
    };
}
function M5(t, n, e) {
    return function() {
        var r = n.apply(this, arguments);
        null == r ? this.style.removeProperty(t) : this.style.setProperty(t, r, e);
    };
}
function D6(t, n) {
    return t.style.getPropertyValue(n) || P6(t).getComputedStyle(t, null).getPropertyValue(n);
}
function V5(t) {
    return function() {
        delete this[t];
    };
}
function O5(t, n) {
    return function() {
        this[t] = n;
    };
}
function R6(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        null == e ? delete this[t] : this[t] = e;
    };
}
function j5(t) {
    return t.trim().split(/^|\s+/);
}
function H7(t) {
    return t.classList || new I5(t);
}
function I5(t) {
    this._node = t, this._names = j5(t.getAttribute("class") || "");
}
function U4(t, n) {
    for(var e = H7(t), r = -1, i = n.length; ++r < i;)e.add(n[r]);
}
function X6(t, n) {
    for(var e = H7(t), r = -1, i = n.length; ++r < i;)e.remove(n[r]);
}
function G6(t) {
    return function() {
        U4(this, t);
    };
}
function Y6(t) {
    return function() {
        X6(this, t);
    };
}
function k5(t, n) {
    return function() {
        (n.apply(this, arguments) ? U4 : X6)(this, t);
    };
}
function z5() {
    this.textContent = "";
}
function F7(t) {
    return function() {
        this.textContent = t;
    };
}
function J6(t) {
    return function() {
        var n = t.apply(this, arguments);
        this.textContent = null == n ? "" : n;
    };
}
function K6() {
    this.innerHTML = "";
}
function Q5(t) {
    return function() {
        this.innerHTML = t;
    };
}
function W6(t) {
    return function() {
        var n = t.apply(this, arguments);
        this.innerHTML = null == n ? "" : n;
    };
}
function Z6() {
    this.nextSibling && this.parentNode.appendChild(this);
}
function $9() {
    this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function tt3() {
    return null;
}
function nt2() {
    var t = this.parentNode;
    t && t.removeChild(this);
}
function et1() {
    var t = this.cloneNode(!1), n = this.parentNode;
    return n ? n.insertBefore(t, this.nextSibling) : t;
}
function rt2() {
    var t = this.cloneNode(!0), n = this.parentNode;
    return n ? n.insertBefore(t, this.nextSibling) : t;
}
function it3(t) {
    return function() {
        var n = this.__on;
        if (n) {
            for(var e, r = 0, i = -1, o = n.length; r < o; ++r)e = n[r], t.type && e.type !== t.type || e.name !== t.name ? n[++i] = e : this.removeEventListener(e.type, e.listener, e.options);
            ++i ? n.length = i : delete this.__on;
        }
    };
}
function ot2(t, n, e) {
    return function() {
        var r, i = this.__on, o = function(t) {
            return function(n) {
                t.call(this, n, this.__data__);
            };
        }(n);
        if (i) {
            for(var u = 0, s = i.length; u < s; ++u)if ((r = i[u]).type === t.type && r.name === t.name) return this.removeEventListener(r.type, r.listener, r.options), this.addEventListener(r.type, r.listener = o, r.options = e), void (r.value = n);
        }
        this.addEventListener(t.type, o, e), r = {
            type: t.type,
            name: t.name,
            value: n,
            listener: o,
            options: e
        }, i ? i.push(r) : this.__on = [
            r
        ];
    };
}
function ut2(t, n, e) {
    var r = P6(t), i = r.CustomEvent;
    "function" == typeof i ? i = new i(n, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(n, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(n, !1, !1)), t.dispatchEvent(i);
}
function st2(t, n) {
    return function() {
        return ut2(this, t, n);
    };
}
function ct2(t, n) {
    return function() {
        return ut2(this, t, n.apply(this, arguments));
    };
}
m4.prototype = {
    constructor: m4,
    appendChild: function(t) {
        return this._parent.insertBefore(t, this._next);
    },
    insertBefore: function(t, n) {
        return this._parent.insertBefore(t, n);
    },
    querySelector: function(t) {
        return this._parent.querySelector(t);
    },
    querySelectorAll: function(t) {
        return this._parent.querySelectorAll(t);
    }
}, I5.prototype = {
    add: function(t) {
        this._names.indexOf(t) < 0 && (this._names.push(t), this._node.setAttribute("class", this._names.join(" ")));
    },
    remove: function(t) {
        var n = this._names.indexOf(t);
        n >= 0 && (this._names.splice(n, 1), this._node.setAttribute("class", this._names.join(" ")));
    },
    contains: function(t) {
        return this._names.indexOf(t) >= 0;
    }
};
var at2 = [
    null
];
function lt2(t, n) {
    this._groups = t, this._parents = n;
}
function ft2() {
    return new lt2([
        [
            document.documentElement
        ]
    ], at2);
}
function ht2(t) {
    return "string" == typeof t ? new lt2([
        [
            document.querySelector(t)
        ]
    ], [
        document.documentElement
    ]) : new lt2([
        [
            t
        ]
    ], at2);
}
lt2.prototype = ft2.prototype = {
    constructor: lt2,
    select: function(t) {
        "function" != typeof t && (t = s3(t));
        for(var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)for(var o, u, c = n[i], a = c.length, l = r[i] = new Array(a), f = 0; f < a; ++f)(o = c[f]) && (u = t.call(o, o.__data__, f, c)) && ("__data__" in o && (u.__data__ = o.__data__), l[f] = u);
        return new lt2(r, this._parents);
    },
    selectAll: function(t) {
        t = "function" == typeof t ? function(t) {
            return function() {
                return c5(t.apply(this, arguments));
            };
        }(t) : l1(t);
        for(var n = this._groups, e = n.length, r = [], i = [], o = 0; o < e; ++o)for(var u, s = n[o], a = s.length, f = 0; f < a; ++f)(u = s[f]) && (r.push(t.call(u, u.__data__, f, s)), i.push(u));
        return new lt2(r, i);
    },
    selectChild: function(t) {
        return this.select(null == t ? _3 : function(t) {
            return function() {
                return p5.call(this.children, t);
            };
        }("function" == typeof t ? t : h5(t)));
    },
    selectChildren: function(t) {
        return this.selectAll(null == t ? y7 : function(t) {
            return function() {
                return d4.call(this.children, t);
            };
        }("function" == typeof t ? t : h5(t)));
    },
    filter: function(t) {
        "function" != typeof t && (t = f4(t));
        for(var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)for(var o, u = n[i], s = u.length, c = r[i] = [], a = 0; a < s; ++a)(o = u[a]) && t.call(o, o.__data__, a, u) && c.push(o);
        return new lt2(r, this._parents);
    },
    data: function(t, n) {
        if (!arguments.length) return Array.from(this, A5);
        var e, r = n ? w6 : g5, i = this._parents, o = this._groups;
        "function" != typeof t && (e = t, t = function() {
            return e;
        });
        for(var u = o.length, s = new Array(u), c = new Array(u), a = new Array(u), l = 0; l < u; ++l){
            var f = i[l], h = o[l], p = h.length, _ = x5(t.call(f, f && f.__data__, l, i)), d = _.length, y = c[l] = new Array(d), v = s[l] = new Array(d);
            r(f, h, y, v, a[l] = new Array(p), _, n);
            for(var m, S, b = 0, E = 0; b < d; ++b)if (m = y[b]) {
                for(b >= E && (E = b + 1); !(S = v[E]) && ++E < d;);
                m._next = S || null;
            }
        }
        return (s = new lt2(s, i))._enter = c, s._exit = a, s;
    },
    enter: function() {
        return new lt2(this._enter || this._groups.map(v6), this._parents);
    },
    exit: function() {
        return new lt2(this._exit || this._groups.map(v6), this._parents);
    },
    join: function(t, n, e) {
        var r = this.enter(), i = this, o = this.exit();
        return "function" == typeof t ? (r = t(r)) && (r = r.selection()) : r = r.append(t + ""), null != n && (i = n(i)) && (i = i.selection()), null == e ? o.remove() : e(o), r && i ? r.merge(i).order() : i;
    },
    merge: function(t) {
        for(var n = t.selection ? t.selection() : t, e = this._groups, r = n._groups, i = e.length, o = r.length, u = Math.min(i, o), s = new Array(i), c = 0; c < u; ++c)for(var a, l = e[c], f = r[c], h = l.length, p = s[c] = new Array(h), _ = 0; _ < h; ++_)(a = l[_] || f[_]) && (p[_] = a);
        for(; c < i; ++c)s[c] = e[c];
        return new lt2(s, this._parents);
    },
    selection: function() {
        return this;
    },
    order: function() {
        for(var t = this._groups, n = -1, e = t.length; ++n < e;)for(var r, i = t[n], o = i.length - 1, u = i[o]; --o >= 0;)(r = i[o]) && (u && 4 ^ r.compareDocumentPosition(u) && u.parentNode.insertBefore(r, u), u = r);
        return this;
    },
    sort: function(t) {
        function n(n, e) {
            return n && e ? t(n.__data__, e.__data__) : !n - !e;
        }
        t || (t = S5);
        for(var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o){
            for(var u, s = e[o], c = s.length, a = i[o] = new Array(c), l = 0; l < c; ++l)(u = s[l]) && (a[l] = u);
            a.sort(n);
        }
        return new lt2(i, this._parents).order();
    },
    call: function() {
        var t = arguments[0];
        return arguments[0] = this, t.apply(null, arguments), this;
    },
    nodes: function() {
        return Array.from(this);
    },
    node: function() {
        for(var t = this._groups, n = 0, e = t.length; n < e; ++n)for(var r = t[n], i = 0, o = r.length; i < o; ++i){
            var u = r[i];
            if (u) return u;
        }
        return null;
    },
    size: function() {
        let t = 0;
        for (const n of this)++t;
        return t;
    },
    empty: function() {
        return !this.node();
    },
    each: function(t) {
        for(var n = this._groups, e = 0, r = n.length; e < r; ++e)for(var i, o = n[e], u = 0, s = o.length; u < s; ++u)(i = o[u]) && t.call(i, i.__data__, u, o);
        return this;
    },
    attr: function(t, n) {
        var r = e5(t);
        if (arguments.length < 2) {
            var i = this.node();
            return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
        }
        return this.each((null == n ? r.local ? E4 : b7 : "function" == typeof n ? r.local ? B4 : L6 : r.local ? C3 : N5)(r, n));
    },
    style: function(t, n, e) {
        return arguments.length > 1 ? this.each((null == n ? T5 : "function" == typeof n ? M5 : q8)(t, n, null == e ? "" : e)) : D6(this.node(), t);
    },
    property: function(t, n) {
        return arguments.length > 1 ? this.each((null == n ? V5 : "function" == typeof n ? R6 : O5)(t, n)) : this.node()[t];
    },
    classed: function(t, n) {
        var e = j5(t + "");
        if (arguments.length < 2) {
            for(var r = H7(this.node()), i = -1, o = e.length; ++i < o;)if (!r.contains(e[i])) return !1;
            return !0;
        }
        return this.each(("function" == typeof n ? k5 : n ? G6 : Y6)(e, n));
    },
    text: function(t) {
        return arguments.length ? this.each(null == t ? z5 : ("function" == typeof t ? J6 : F7)(t)) : this.node().textContent;
    },
    html: function(t) {
        return arguments.length ? this.each(null == t ? K6 : ("function" == typeof t ? W6 : Q5)(t)) : this.node().innerHTML;
    },
    raise: function() {
        return this.each(Z6);
    },
    lower: function() {
        return this.each($9);
    },
    append: function(t) {
        var n = "function" == typeof t ? t : o5(t);
        return this.select(function() {
            return this.appendChild(n.apply(this, arguments));
        });
    },
    insert: function(t, n) {
        var e = "function" == typeof t ? t : o5(t), r = null == n ? tt3 : "function" == typeof n ? n : s3(n);
        return this.select(function() {
            return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null);
        });
    },
    remove: function() {
        return this.each(nt2);
    },
    clone: function(t) {
        return this.select(t ? rt2 : et1);
    },
    datum: function(t) {
        return arguments.length ? this.property("__data__", t) : this.node().__data__;
    },
    on: function(t, n, e) {
        var r, i, o = function(t) {
            return t.trim().split(/^|\s+/).map(function(t) {
                var n = "", e = t.indexOf(".");
                return e >= 0 && (n = t.slice(e + 1), t = t.slice(0, e)), {
                    type: t,
                    name: n
                };
            });
        }(t + ""), u = o.length;
        if (!(arguments.length < 2)) {
            for(s = n ? ot2 : it3, r = 0; r < u; ++r)this.each(s(o[r], n, e));
            return this;
        }
        var s = this.node().__on;
        if (s) {
            for(var c, a = 0, l = s.length; a < l; ++a)for(r = 0, c = s[a]; r < u; ++r)if ((i = o[r]).type === c.type && i.name === c.name) return c.value;
        }
    },
    dispatch: function(t, n) {
        return this.each(("function" == typeof n ? ct2 : st2)(t, n));
    },
    [Symbol.iterator]: function*() {
        for(var t = this._groups, n = 0, e = t.length; n < e; ++n)for(var r, i = t[n], o = 0, u = i.length; o < u; ++o)(r = i[o]) && (yield r);
    }
};
var _t1 = 0;
function dt1() {
    return new yt1;
}
function yt1() {
    this._ = "@" + (++_t1).toString(36);
}
function vt2(t) {
    let n;
    for(; n = t.sourceEvent;)t = n;
    return t;
}
function mt2(t, n) {
    if (t = vt2(t), void 0 === n && (n = t.currentTarget), n) {
        var e = n.ownerSVGElement || n;
        if (e.createSVGPoint) {
            var r = e.createSVGPoint();
            return r.x = t.clientX, r.y = t.clientY, [
                (r = r.matrixTransform(n.getScreenCTM().inverse())).x,
                r.y
            ];
        }
        if (n.getBoundingClientRect) {
            var i = n.getBoundingClientRect();
            return [
                t.clientX - i.left - n.clientLeft,
                t.clientY - i.top - n.clientTop
            ];
        }
    }
    return [
        t.pageX,
        t.pageY
    ];
}
yt1.prototype = dt1.prototype = {
    constructor: yt1,
    get: function(t) {
        for(var n = this._; !(n in t);)if (!(t = t.parentNode)) return;
        return t[n];
    },
    set: function(t, n) {
        return t[this._] = n;
    },
    remove: function(t) {
        return this._ in t && delete t[this._];
    },
    toString: function() {
        return this._;
    }
};
function s4(e, { sourceEvent: t, subject: n, target: r, identifier: o, active: a, x: i, y: u, dx: c, dy: l, dispatch: s }) {
    Object.defineProperties(this, {
        type: {
            value: e,
            enumerable: !0,
            configurable: !0
        },
        sourceEvent: {
            value: t,
            enumerable: !0,
            configurable: !0
        },
        subject: {
            value: n,
            enumerable: !0,
            configurable: !0
        },
        target: {
            value: r,
            enumerable: !0,
            configurable: !0
        },
        identifier: {
            value: o,
            enumerable: !0,
            configurable: !0
        },
        active: {
            value: a,
            enumerable: !0,
            configurable: !0
        },
        x: {
            value: i,
            enumerable: !0,
            configurable: !0
        },
        y: {
            value: u,
            enumerable: !0,
            configurable: !0
        },
        dx: {
            value: c,
            enumerable: !0,
            configurable: !0
        },
        dy: {
            value: l,
            enumerable: !0,
            configurable: !0
        },
        _: {
            value: s
        }
    });
}
s4.prototype.on = function() {
    var e = this._.on.apply(this._, arguments);
    return e === this._ ? this : e;
};
function t5(t, n, e) {
    t.prototype = n.prototype = e, e.constructor = t;
}
function n6(t, n) {
    var e = Object.create(t.prototype);
    for(var i in n)e[i] = n[i];
    return e;
}
function e6() {}
var i4 = .7, r6 = 1 / i4, a3 = "\\s*([+-]?\\d+)\\s*", s5 = "\\s*([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)\\s*", h6 = "\\s*([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)%\\s*", o6 = /^#([0-9a-f]{3,8})$/, l2 = new RegExp("^rgb\\(" + [
    a3,
    a3,
    a3
] + "\\)$"), u5 = new RegExp("^rgb\\(" + [
    h6,
    h6,
    h6
] + "\\)$"), c6 = new RegExp("^rgba\\(" + [
    a3,
    a3,
    a3,
    s5
] + "\\)$"), g6 = new RegExp("^rgba\\(" + [
    h6,
    h6,
    h6,
    s5
] + "\\)$"), f5 = new RegExp("^hsl\\(" + [
    s5,
    h6,
    h6
] + "\\)$"), p6 = new RegExp("^hsla\\(" + [
    s5,
    h6,
    h6,
    s5
] + "\\)$"), d5 = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
};
function b8() {
    return this.rgb().formatHex();
}
function w7() {
    return this.rgb().formatRgb();
}
function y8(t) {
    var n, e;
    return t = (t + "").trim().toLowerCase(), (n = o6.exec(t)) ? (e = n[1].length, n = parseInt(n[1], 16), 6 === e ? m5(n) : 3 === e ? new v7(n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | 240 & n, (15 & n) << 4 | 15 & n, 1) : 8 === e ? N6(n >> 24 & 255, n >> 16 & 255, n >> 8 & 255, (255 & n) / 255) : 4 === e ? N6(n >> 12 & 15 | n >> 8 & 240, n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | 240 & n, ((15 & n) << 4 | 15 & n) / 255) : null) : (n = l2.exec(t)) ? new v7(n[1], n[2], n[3], 1) : (n = u5.exec(t)) ? new v7(255 * n[1] / 100, 255 * n[2] / 100, 255 * n[3] / 100, 1) : (n = c6.exec(t)) ? N6(n[1], n[2], n[3], n[4]) : (n = g6.exec(t)) ? N6(255 * n[1] / 100, 255 * n[2] / 100, 255 * n[3] / 100, n[4]) : (n = f5.exec(t)) ? E5(n[1], n[2] / 100, n[3] / 100, 1) : (n = p6.exec(t)) ? E5(n[1], n[2] / 100, n[3] / 100, n[4]) : d5.hasOwnProperty(t) ? m5(d5[t]) : "transparent" === t ? new v7(NaN, NaN, NaN, 0) : null;
}
function m5(t) {
    return new v7(t >> 16 & 255, t >> 8 & 255, 255 & t, 1);
}
function N6(t, n, e, i) {
    return i <= 0 && (t = n = e = NaN), new v7(t, n, e, i);
}
function k6(t) {
    return t instanceof e6 || (t = y8(t)), t ? new v7((t = t.rgb()).r, t.g, t.b, t.opacity) : new v7;
}
function M6(t, n, e, i) {
    return 1 === arguments.length ? k6(t) : new v7(t, n, e, null == i ? 1 : i);
}
function v7(t, n, e, i) {
    this.r = +t, this.g = +n, this.b = +e, this.opacity = +i;
}
function x6() {
    return "#" + R7(this.r) + R7(this.g) + R7(this.b);
}
function q9() {
    var t = this.opacity;
    return (1 === (t = isNaN(t) ? 1 : Math.max(0, Math.min(1, t))) ? "rgb(" : "rgba(") + Math.max(0, Math.min(255, Math.round(this.r) || 0)) + ", " + Math.max(0, Math.min(255, Math.round(this.g) || 0)) + ", " + Math.max(0, Math.min(255, Math.round(this.b) || 0)) + (1 === t ? ")" : ", " + t + ")");
}
function R7(t) {
    return ((t = Math.max(0, Math.min(255, Math.round(t) || 0))) < 16 ? "0" : "") + t.toString(16);
}
function E5(t, n, e, i) {
    return i <= 0 ? t = n = e = NaN : e <= 0 || e >= 1 ? t = n = NaN : n <= 0 && (t = NaN), new j6(t, n, e, i);
}
function $10(t) {
    if (t instanceof j6) return new j6(t.h, t.s, t.l, t.opacity);
    if (t instanceof e6 || (t = y8(t)), !t) return new j6;
    if (t instanceof j6) return t;
    var n = (t = t.rgb()).r / 255, i = t.g / 255, r = t.b / 255, a = Math.min(n, i, r), s = Math.max(n, i, r), h = NaN, o = s - a, l = (s + a) / 2;
    return o ? (h = n === s ? (i - r) / o + 6 * (i < r) : i === s ? (r - n) / o + 2 : (n - i) / o + 4, o /= l < .5 ? s + a : 2 - s - a, h *= 60) : o = l > 0 && l < 1 ? 0 : h, new j6(h, o, l, t.opacity);
}
function H8(t, n, e, i) {
    return 1 === arguments.length ? $10(t) : new j6(t, n, e, null == i ? 1 : i);
}
function j6(t, n, e, i) {
    this.h = +t, this.s = +n, this.l = +e, this.opacity = +i;
}
function I6(t, n, e) {
    return 255 * (t < 60 ? n + (e - n) * t / 60 : t < 180 ? e : t < 240 ? n + (e - n) * (240 - t) / 60 : n);
}
t5(e6, y8, {
    copy: function(t) {
        return Object.assign(new this.constructor, this, t);
    },
    displayable: function() {
        return this.rgb().displayable();
    },
    hex: b8,
    formatHex: b8,
    formatHsl: function() {
        return $10(this).formatHsl();
    },
    formatRgb: w7,
    toString: w7
}), t5(v7, M6, n6(e6, {
    brighter: function(t) {
        return t = null == t ? r6 : Math.pow(r6, t), new v7(this.r * t, this.g * t, this.b * t, this.opacity);
    },
    darker: function(t) {
        return t = null == t ? i4 : Math.pow(i4, t), new v7(this.r * t, this.g * t, this.b * t, this.opacity);
    },
    rgb: function() {
        return this;
    },
    displayable: function() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
    },
    hex: x6,
    formatHex: x6,
    formatRgb: q9,
    toString: q9
})), t5(j6, H8, n6(e6, {
    brighter: function(t) {
        return t = null == t ? r6 : Math.pow(r6, t), new j6(this.h, this.s, this.l * t, this.opacity);
    },
    darker: function(t) {
        return t = null == t ? i4 : Math.pow(i4, t), new j6(this.h, this.s, this.l * t, this.opacity);
    },
    rgb: function() {
        var t = this.h % 360 + 360 * (this.h < 0), n = isNaN(t) || isNaN(this.s) ? 0 : this.s, e = this.l, i = e + (e < .5 ? e : 1 - e) * n, r = 2 * e - i;
        return new v7(I6(t >= 240 ? t - 240 : t + 120, r, i), I6(t, r, i), I6(t < 120 ? t + 240 : t - 120, r, i), this.opacity);
    },
    displayable: function() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
    },
    formatHsl: function() {
        var t = this.opacity;
        return (1 === (t = isNaN(t) ? 1 : Math.max(0, Math.min(1, t))) ? "hsl(" : "hsla(") + (this.h || 0) + ", " + 100 * (this.s || 0) + "%, " + 100 * (this.l || 0) + "%" + (1 === t ? ")" : ", " + t + ")");
    }
}));
const O6 = Math.PI / 180, P7 = 180 / Math.PI, S6 = .96422, z6 = .82521, C4 = 4 / 29, L7 = 6 / 29, A6 = 3 * L7 * L7, B5 = L7 * L7 * L7;
function D7(t) {
    if (t instanceof J7) return new J7(t.l, t.a, t.b, t.opacity);
    if (t instanceof Y7) return Z7(t);
    t instanceof v7 || (t = k6(t));
    var n, e, i = U5(t.r), r = U5(t.g), a = U5(t.b), s = K7((.2225045 * i + .7168786 * r + .0606169 * a) / 1);
    return i === r && r === a ? n = e = s : (n = K7((.4360747 * i + .3850649 * r + .1430804 * a) / S6), e = K7((.0139322 * i + .0971045 * r + .7141733 * a) / z6)), new J7(116 * s - 16, 500 * (n - s), 200 * (s - e), t.opacity);
}
function G7(t, n, e, i) {
    return 1 === arguments.length ? D7(t) : new J7(t, n, e, null == i ? 1 : i);
}
function J7(t, n, e, i) {
    this.l = +t, this.a = +n, this.b = +e, this.opacity = +i;
}
function K7(t) {
    return t > B5 ? Math.pow(t, 1 / 3) : t / A6 + C4;
}
function Q6(t) {
    return t > L7 ? t * t * t : A6 * (t - C4);
}
function T6(t) {
    return 255 * (t <= .0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - .055);
}
function U5(t) {
    return (t /= 255) <= .04045 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4);
}
function V6(t) {
    if (t instanceof Y7) return new Y7(t.h, t.c, t.l, t.opacity);
    if (t instanceof J7 || (t = D7(t)), 0 === t.a && 0 === t.b) return new Y7(NaN, 0 < t.l && t.l < 100 ? 0 : NaN, t.l, t.opacity);
    var n = Math.atan2(t.b, t.a) * P7;
    return new Y7(n < 0 ? n + 360 : n, Math.sqrt(t.a * t.a + t.b * t.b), t.l, t.opacity);
}
function X7(t, n, e, i) {
    return 1 === arguments.length ? V6(t) : new Y7(t, n, e, null == i ? 1 : i);
}
function Y7(t, n, e, i) {
    this.h = +t, this.c = +n, this.l = +e, this.opacity = +i;
}
function Z7(t) {
    if (isNaN(t.h)) return new J7(t.l, 0, 0, t.opacity);
    var n = t.h * O6;
    return new J7(t.l, Math.cos(n) * t.c, Math.sin(n) * t.c, t.opacity);
}
t5(J7, G7, n6(e6, {
    brighter: function(t) {
        return new J7(this.l + 18 * (null == t ? 1 : t), this.a, this.b, this.opacity);
    },
    darker: function(t) {
        return new J7(this.l - 18 * (null == t ? 1 : t), this.a, this.b, this.opacity);
    },
    rgb: function() {
        var t = (this.l + 16) / 116, n = isNaN(this.a) ? t : t + this.a / 500, e = isNaN(this.b) ? t : t - this.b / 200;
        return new v7(T6(3.1338561 * (n = S6 * Q6(n)) - 1.6168667 * (t = 1 * Q6(t)) - .4906146 * (e = z6 * Q6(e))), T6(-.9787684 * n + 1.9161415 * t + .033454 * e), T6(.0719453 * n - .2289914 * t + 1.4052427 * e), this.opacity);
    }
})), t5(Y7, X7, n6(e6, {
    brighter: function(t) {
        return new Y7(this.h, this.c, this.l + 18 * (null == t ? 1 : t), this.opacity);
    },
    darker: function(t) {
        return new Y7(this.h, this.c, this.l - 18 * (null == t ? 1 : t), this.opacity);
    },
    rgb: function() {
        return Z7(this).rgb();
    }
}));
var _4 = -.14861, tt4 = 1.78277, nt3 = -.29227, et2 = -.90649, it4 = 1.97294, rt3 = it4 * et2, at3 = it4 * tt4, st3 = tt4 * nt3 - et2 * _4;
function ht3(t, n, e, i) {
    return 1 === arguments.length ? function(t) {
        if (t instanceof ot3) return new ot3(t.h, t.s, t.l, t.opacity);
        t instanceof v7 || (t = k6(t));
        var n = t.r / 255, e = t.g / 255, i = t.b / 255, r = (st3 * i + rt3 * n - at3 * e) / (st3 + rt3 - at3), a = i - r, s = (it4 * (e - r) - nt3 * a) / et2, h = Math.sqrt(s * s + a * a) / (it4 * r * (1 - r)), o = h ? Math.atan2(s, a) * P7 - 120 : NaN;
        return new ot3(o < 0 ? o + 360 : o, h, r, t.opacity);
    }(t) : new ot3(t, n, e, null == i ? 1 : i);
}
function ot3(t, n, e, i) {
    this.h = +t, this.s = +n, this.l = +e, this.opacity = +i;
}
t5(ot3, ht3, n6(e6, {
    brighter: function(t) {
        return t = null == t ? r6 : Math.pow(r6, t), new ot3(this.h, this.s, this.l * t, this.opacity);
    },
    darker: function(t) {
        return t = null == t ? i4 : Math.pow(i4, t), new ot3(this.h, this.s, this.l * t, this.opacity);
    },
    rgb: function() {
        var t = isNaN(this.h) ? 0 : (this.h + 120) * O6, n = +this.l, e = isNaN(this.s) ? 0 : this.s * n * (1 - n), i = Math.cos(t), r = Math.sin(t);
        return new v7(255 * (n + e * (_4 * i + tt4 * r)), 255 * (n + e * (nt3 * i + et2 * r)), 255 * (n + e * (it4 * i)), this.opacity);
    }
}));
function u6(t, n, r, e, a) {
    var o = t * t, u = o * t;
    return ((1 - 3 * t + 3 * o - u) * n + (4 - 6 * o + 3 * u) * r + (1 + 3 * t + 3 * o - 3 * u) * e + u * a) / 6;
}
function i5(t) {
    var n = t.length - 1;
    return function(r) {
        var e = r <= 0 ? r = 0 : r >= 1 ? (r = 1, n - 1) : Math.floor(r * n), a = t[e], o = t[e + 1], i = e > 0 ? t[e - 1] : 2 * a - o, c = e < n - 1 ? t[e + 2] : 2 * o - a;
        return u6((r - e / n) * n, i, a, o, c);
    };
}
function c7(t) {
    var n = t.length;
    return function(r) {
        var e = Math.floor(((r %= 1) < 0 ? ++r : r) * n), a = t[(e + n - 1) % n], o = t[e % n], i = t[(e + 1) % n], c = t[(e + 2) % n];
        return u6((r - e / n) * n, a, o, i, c);
    };
}
var l3 = (t)=>()=>t;
function s6(t, n) {
    return function(r) {
        return t + r * n;
    };
}
function f6(t, n) {
    var r = n - t;
    return r ? s6(t, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : l3(isNaN(t) ? n : t);
}
function h7(t) {
    return 1 == (t = +t) ? p7 : function(n, r) {
        return r - n ? function(t, n, r) {
            return t = Math.pow(t, r), n = Math.pow(n, r) - t, r = 1 / r, function(e) {
                return Math.pow(t + e * n, r);
            };
        }(n, r, t) : l3(isNaN(n) ? r : n);
    };
}
function p7(t, n) {
    var r = n - t;
    return r ? s6(t, r) : l3(isNaN(t) ? n : t);
}
var v8 = function n(r) {
    var e = h7(r);
    function a(n, r) {
        var a = e((n = M6(n)).r, (r = M6(r)).r), o = e(n.g, r.g), u = e(n.b, r.b), i = p7(n.opacity, r.opacity);
        return function(t) {
            return n.r = a(t), n.g = o(t), n.b = u(t), n.opacity = i(t), n + "";
        };
    }
    return a.gamma = n, a;
}(1);
function g7(n) {
    return function(r) {
        var e, a, o = r.length, u = new Array(o), i = new Array(o), c = new Array(o);
        for(e = 0; e < o; ++e)a = M6(r[e]), u[e] = a.r || 0, i[e] = a.g || 0, c[e] = a.b || 0;
        return u = n(u), i = n(i), c = n(c), a.opacity = 1, function(t) {
            return a.r = u(t), a.g = i(t), a.b = c(t), a + "";
        };
    };
}
var M7 = g7(i5), x7 = g7(c7);
function y9(t, n) {
    n || (n = []);
    var r, e = t ? Math.min(n.length, t.length) : 0, a = n.slice();
    return function(o) {
        for(r = 0; r < e; ++r)a[r] = t[r] * (1 - o) + n[r] * o;
        return a;
    };
}
function b9(t) {
    return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function m6(t, n) {
    var r, e = n ? n.length : 0, a = t ? Math.min(e, t.length) : 0, o = new Array(a), u = new Array(e);
    for(r = 0; r < a; ++r)o[r] = R8(t[r], n[r]);
    for(; r < e; ++r)u[r] = n[r];
    return function(t) {
        for(r = 0; r < a; ++r)u[r] = o[r](t);
        return u;
    };
}
function d6(t, n) {
    var r = new Date;
    return t = +t, n = +n, function(e) {
        return r.setTime(t * (1 - e) + n * e), r;
    };
}
function X8(t, n) {
    return t = +t, n = +n, function(r) {
        return t * (1 - r) + n * r;
    };
}
function A7(t, n) {
    var r, e = {}, a = {};
    for(r in null !== t && "object" == typeof t || (t = {}), null !== n && "object" == typeof n || (n = {}), n)r in t ? e[r] = R8(t[r], n[r]) : a[r] = n[r];
    return function(t) {
        for(r in e)a[r] = e[r](t);
        return a;
    };
}
var N7 = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Y8 = new RegExp(N7.source, "g");
function D8(t, n) {
    var r, e, a, o = N7.lastIndex = Y8.lastIndex = 0, u = -1, i = [], c = [];
    for(t += "", n += ""; (r = N7.exec(t)) && (e = Y8.exec(n));)(a = e.index) > o && (a = n.slice(o, a), i[u] ? i[u] += a : i[++u] = a), (r = r[0]) === (e = e[0]) ? i[u] ? i[u] += e : i[++u] = e : (i[++u] = null, c.push({
        i: u,
        x: X8(r, e)
    })), o = Y8.lastIndex;
    return o < n.length && (a = n.slice(o), i[u] ? i[u] += a : i[++u] = a), i.length < 2 ? c[0] ? function(t) {
        return function(n) {
            return t(n) + "";
        };
    }(c[0].x) : function(t) {
        return function() {
            return t;
        };
    }(n) : (n = c.length, function(t) {
        for(var r, e = 0; e < n; ++e)i[(r = c[e]).i] = r.x(t);
        return i.join("");
    });
}
function R8(t, r) {
    var e, a = typeof r;
    return null == r || "boolean" === a ? l3(r) : ("number" === a ? X8 : "string" === a ? (e = y8(r)) ? (r = e, v8) : D8 : r instanceof y8 ? v8 : r instanceof Date ? d6 : b9(r) ? y9 : Array.isArray(r) ? m6 : "function" != typeof r.valueOf && "function" != typeof r.toString || isNaN(r) ? A7 : X8)(t, r);
}
function j7(t, n) {
    return t = +t, n = +n, function(r) {
        return Math.round(t * (1 - r) + n * r);
    };
}
var q10, B6 = 180 / Math.PI, C5 = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1
};
function H9(t, n, r, e, a, o) {
    var u, i, c;
    return (u = Math.sqrt(t * t + n * n)) && (t /= u, n /= u), (c = t * r + n * e) && (r -= t * c, e -= n * c), (i = Math.sqrt(r * r + e * e)) && (r /= i, e /= i, c /= i), t * e < n * r && (t = -t, n = -n, c = -c, u = -u), {
        translateX: a,
        translateY: o,
        rotate: Math.atan2(n, t) * B6,
        skewX: Math.atan(c) * B6,
        scaleX: u,
        scaleY: i
    };
}
function I7(t, n, r, e) {
    function a(t) {
        return t.length ? t.pop() + " " : "";
    }
    return function(o, u) {
        var i = [], c = [];
        return o = t(o), u = t(u), function(t, e, a, o, u, i) {
            if (t !== a || e !== o) {
                var c = u.push("translate(", null, n, null, r);
                i.push({
                    i: c - 4,
                    x: X8(t, a)
                }, {
                    i: c - 2,
                    x: X8(e, o)
                });
            } else (a || o) && u.push("translate(" + a + n + o + r);
        }(o.translateX, o.translateY, u.translateX, u.translateY, i, c), function(t, n, r, o) {
            t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), o.push({
                i: r.push(a(r) + "rotate(", null, e) - 2,
                x: X8(t, n)
            })) : n && r.push(a(r) + "rotate(" + n + e);
        }(o.rotate, u.rotate, i, c), function(t, n, r, o) {
            t !== n ? o.push({
                i: r.push(a(r) + "skewX(", null, e) - 2,
                x: X8(t, n)
            }) : n && r.push(a(r) + "skewX(" + n + e);
        }(o.skewX, u.skewX, i, c), function(t, n, r, e, o, u) {
            if (t !== r || n !== e) {
                var i = o.push(a(o) + "scale(", null, ",", null, ")");
                u.push({
                    i: i - 4,
                    x: X8(t, r)
                }, {
                    i: i - 2,
                    x: X8(n, e)
                });
            } else 1 === r && 1 === e || o.push(a(o) + "scale(" + r + "," + e + ")");
        }(o.scaleX, o.scaleY, u.scaleX, u.scaleY, i, c), o = u = null, function(t) {
            for(var n, r = -1, e = c.length; ++r < e;)i[(n = c[r]).i] = n.x(t);
            return i.join("");
        };
    };
}
var L8 = I7(function(t) {
    const n = new ("function" == typeof DOMMatrix ? DOMMatrix : WebKitCSSMatrix)(t + "");
    return n.isIdentity ? C5 : H9(n.a, n.b, n.c, n.d, n.e, n.f);
}, "px, ", "px)", "deg)"), O7 = I7(function(t) {
    return null == t ? C5 : (q10 || (q10 = document.createElementNS("http://www.w3.org/2000/svg", "g")), q10.setAttribute("transform", t), (t = q10.transform.baseVal.consolidate()) ? H9((t = t.matrix).a, t.b, t.c, t.d, t.e, t.f) : C5);
}, ", ", ")", ")");
function E6(t) {
    return ((t = Math.exp(t)) + 1 / t) / 2;
}
(function t(n, r, e) {
    function a(t, a) {
        var o, u, i = t[0], c = t[1], l = t[2], s = a[0], f = a[1], h = a[2], p = s - i, v = f - c, g = p * p + v * v;
        if (g < 1e-12) u = Math.log(h / l) / n, o = function(t) {
            return [
                i + t * p,
                c + t * v,
                l * Math.exp(n * t * u)
            ];
        };
        else {
            var M = Math.sqrt(g), x = (h * h - l * l + e * g) / (2 * l * r * M), y = (h * h - l * l - e * g) / (2 * h * r * M), b = Math.log(Math.sqrt(x * x + 1) - x), w = Math.log(Math.sqrt(y * y + 1) - y);
            u = (w - b) / n, o = function(t) {
                var e, a = t * u, o = E6(b), s = l / (r * M) * (o * (e = n * a + b, ((e = Math.exp(2 * e)) - 1) / (e + 1)) - function(t) {
                    return ((t = Math.exp(t)) - 1 / t) / 2;
                }(b));
                return [
                    i + s * p,
                    c + s * v,
                    l * o / E6(n * a + b)
                ];
            };
        }
        return o.duration = 1e3 * u * n / Math.SQRT2, o;
    }
    return a.rho = function(n) {
        var r = Math.max(.001, +n), e = r * r;
        return t(r, e, e * e);
    }, a;
})(Math.SQRT2, 2, 4);
function V7(t) {
    return function(n, e) {
        var a = t((n = H8(n)).h, (e = H8(e)).h), o = p7(n.s, e.s), u = p7(n.l, e.l), i = p7(n.opacity, e.opacity);
        return function(t) {
            return n.h = a(t), n.s = o(t), n.l = u(t), n.opacity = i(t), n + "";
        };
    };
}
var Q7 = V7(f6), K8 = V7(p7);
function P8(t, n) {
    var r = p7((t = G7(t)).l, (n = G7(n)).l), a = p7(t.a, n.a), o = p7(t.b, n.b), u = p7(t.opacity, n.opacity);
    return function(n) {
        return t.l = r(n), t.a = a(n), t.b = o(n), t.opacity = u(n), t + "";
    };
}
function W7(t) {
    return function(n, r) {
        var e = t((n = X7(n)).h, (r = X7(r)).h), o = p7(n.c, r.c), u = p7(n.l, r.l), i = p7(n.opacity, r.opacity);
        return function(t) {
            return n.h = e(t), n.c = o(t), n.l = u(t), n.opacity = i(t), n + "";
        };
    };
}
var Z8 = W7(f6), z7 = W7(p7);
function F8(t) {
    return function n(r) {
        function e(n, e) {
            var a = t((n = ht3(n)).h, (e = ht3(e)).h), u = p7(n.s, e.s), i = p7(n.l, e.l), c = p7(n.opacity, e.opacity);
            return function(t) {
                return n.h = a(t), n.s = u(t), n.l = i(Math.pow(t, r)), n.opacity = c(t), n + "";
            };
        }
        return r = +r, e.gamma = n, e;
    }(1);
}
var G8 = F8(f6), J8 = F8(p7);
function U6(t, n) {
    void 0 === n && (n = t, t = R8);
    for(var r = 0, e = n.length - 1, a = n[0], o = new Array(e < 0 ? 0 : e); r < e;)o[r] = t(a, a = n[++r]);
    return function(t) {
        var n = Math.max(0, Math.min(e - 1, Math.floor(t *= e)));
        return o[n](t - n);
    };
}
function $11(t, n) {
    for(var r = new Array(n), e = 0; e < n; ++e)r[e] = t(e / (n - 1));
    return r;
}
var t6, n7, e7 = 0, r7 = 0, o7 = 0, i6 = 0, a4 = 0, l4 = 0, u7 = "object" == typeof performance && performance.now ? performance : Date, c8 = "object" == typeof window && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(t) {
    setTimeout(t, 17);
};
function s7() {
    return a4 || (c8(f7), a4 = u7.now() + l4);
}
function f7() {
    a4 = 0;
}
function _5() {
    this._call = this._time = this._next = null;
}
function w8(t, n, e) {
    var r = new _5;
    return r.restart(t, n, e), r;
}
function m7() {
    s7(), ++e7;
    for(var n, r = t6; r;)(n = a4 - r._time) >= 0 && r._call.call(void 0, n), r = r._next;
    --e7;
}
function p8() {
    a4 = (i6 = u7.now()) + l4, e7 = r7 = 0;
    try {
        m7();
    } finally{
        e7 = 0, function() {
            var e, r, o = t6, i = 1 / 0;
            for(; o;)o._call ? (i > o._time && (i = o._time), e = o, o = o._next) : (r = o._next, o._next = null, o = e ? e._next = r : t6 = r);
            n7 = e, v9(i);
        }(), a4 = 0;
    }
}
function h8() {
    var t = u7.now(), n = t - i6;
    n > 1e3 && (l4 -= n, i6 = t);
}
function v9(t) {
    e7 || (r7 && (r7 = clearTimeout(r7)), t - a4 > 24 ? (t < 1 / 0 && (r7 = setTimeout(p8, t - u7.now() - l4)), o7 && (o7 = clearInterval(o7))) : (o7 || (i6 = u7.now(), o7 = setInterval(h8, 1e3)), e7 = 1, c8(p8)));
}
function x8(t, n, e) {
    var r = new _5;
    return n = null == n ? 0 : +n, r.restart((e)=>{
        r.stop(), t(e + n);
    }, n, e), r;
}
_5.prototype = w8.prototype = {
    constructor: _5,
    restart: function(e, r, o) {
        if ("function" != typeof e) throw new TypeError("callback is not a function");
        o = (null == o ? s7() : +o) + (null == r ? 0 : +r), this._next || n7 === this || (n7 ? n7._next = this : t6 = this, n7 = this), this._call = e, this._time = o, v9();
    },
    stop: function() {
        this._call && (this._call = null, this._time = 1 / 0, v9());
    }
};
function s8(n) {
    return ((n *= 2) <= 1 ? n * n * n : (n -= 2) * n * n + 2) / 2;
}
(function n(t) {
    function e(n) {
        return Math.pow(n, t);
    }
    return t = +t, e.exponent = n, e;
})(3), function n(t) {
    function e(n) {
        return 1 - Math.pow(1 - n, t);
    }
    return t = +t, e.exponent = n, e;
}(3), function n(t) {
    function e(n) {
        return ((n *= 2) <= 1 ? Math.pow(n, t) : 2 - Math.pow(2 - n, t)) / 2;
    }
    return t = +t, e.exponent = n, e;
}(3);
function l5(n) {
    return 1.0009775171065494 * (Math.pow(2, -10 * n) - .0009765625);
}
var L9 = 1.70158, g8 = function n(t) {
    function e(n) {
        return (n = +n) * n * (t * (n - 1) + n);
    }
    return t = +t, e.overshoot = n, e;
}(L9), j8 = function n(t) {
    function e(n) {
        return --n * n * ((n + 1) * t + n) + 1;
    }
    return t = +t, e.overshoot = n, e;
}(L9), z8 = function n(t) {
    function e(n) {
        return ((n *= 2) < 1 ? n * n * ((t + 1) * n - t) : (n -= 2) * n * ((t + 1) * n + t) + 2) / 2;
    }
    return t = +t, e.overshoot = n, e;
}(L9), A8 = 2 * Math.PI, D9 = function n(t, e) {
    var a = Math.asin(1 / (t = Math.max(1, t))) * (e /= A8);
    function u(n) {
        return t * l5(- --n) * Math.sin((a - n) / e);
    }
    return u.amplitude = function(t) {
        return n(t, e * A8);
    }, u.period = function(e) {
        return n(t, e);
    }, u;
}(1, .3), F9 = function n(t, e) {
    var a = Math.asin(1 / (t = Math.max(1, t))) * (e /= A8);
    function u(n) {
        return 1 - t * l5(n = +n) * Math.sin((n + a) / e);
    }
    return u.amplitude = function(t) {
        return n(t, e * A8);
    }, u.period = function(e) {
        return n(t, e);
    }, u;
}(1, .3), G9 = function n(t, e) {
    var a = Math.asin(1 / (t = Math.max(1, t))) * (e /= A8);
    function u(n) {
        return ((n = 2 * n - 1) < 0 ? t * l5(-n) * Math.sin((a - n) / e) : 2 - t * l5(n) * Math.sin((a + n) / e)) / 2;
    }
    return u.amplitude = function(t) {
        return n(t, e * A8);
    }, u.period = function(e) {
        return n(t, e);
    }, u;
}(1, .3);
var m8 = r4("start", "end", "cancel", "interrupt"), y10 = [];
function w9(t, n, e, r, i, o) {
    var u = t.__transition;
    if (u) {
        if (e in u) return;
    } else t.__transition = {};
    !function(t, n, e) {
        var r, i = t.__transition;
        function o(t) {
            e.state = 1, e.timer.restart(u, e.delay, e.time), e.delay <= t && u(t - e.delay);
        }
        function u(o) {
            var a, c, h, _;
            if (1 !== e.state) return f();
            for(a in i)if ((_ = i[a]).name === e.name) {
                if (3 === _.state) return x8(u);
                4 === _.state ? (_.state = 6, _.timer.stop(), _.on.call("interrupt", t, t.__data__, _.index, _.group), delete i[a]) : +a < n && (_.state = 6, _.timer.stop(), _.on.call("cancel", t, t.__data__, _.index, _.group), delete i[a]);
            }
            if (x8(function() {
                3 === e.state && (e.state = 4, e.timer.restart(l, e.delay, e.time), l(o));
            }), e.state = 2, e.on.call("start", t, t.__data__, e.index, e.group), 2 === e.state) {
                for(e.state = 3, r = new Array(h = e.tween.length), a = 0, c = -1; a < h; ++a)(_ = e.tween[a].value.call(t, t.__data__, e.index, e.group)) && (r[++c] = _);
                r.length = c + 1;
            }
        }
        function l(n) {
            for(var i = n < e.duration ? e.ease.call(null, n / e.duration) : (e.timer.restart(f), e.state = 5, 1), o = -1, u = r.length; ++o < u;)r[o].call(t, i);
            5 === e.state && (e.on.call("end", t, t.__data__, e.index, e.group), f());
        }
        function f() {
            for(var r in e.state = 6, e.timer.stop(), delete i[n], i)return;
            delete t.__transition;
        }
        i[n] = e, e.timer = w8(o, 0, e.time);
    }(t, e, {
        name: n,
        index: r,
        group: i,
        on: m8,
        tween: y10,
        time: o.time,
        delay: o.delay,
        duration: o.duration,
        ease: o.ease,
        timer: null,
        state: 0
    });
}
function g9(t, n) {
    var e = A9(t, n);
    if (e.state > 0) throw new Error("too late; already scheduled");
    return e;
}
function x9(t, n) {
    var e = A9(t, n);
    if (e.state > 3) throw new Error("too late; already running");
    return e;
}
function A9(t, n) {
    var e = t.__transition;
    if (!e || !(e = e[n])) throw new Error("transition not found");
    return e;
}
function b10(t, n) {
    var e, r, i, o = t.__transition, u = !0;
    if (o) {
        for(i in n = null == n ? null : n + "", o)(e = o[i]).name === n ? (r = e.state > 2 && e.state < 5, e.state = 6, e.timer.stop(), e.on.call(r ? "interrupt" : "cancel", t, t.__data__, e.index, e.group), delete o[i]) : u = !1;
        u && delete t.__transition;
    }
}
function E7(t, n) {
    var e, r;
    return function() {
        var i = x9(this, t), o = i.tween;
        if (o !== e) {
            for(var u = 0, a = (r = e = o).length; u < a; ++u)if (r[u].name === n) {
                (r = r.slice()).splice(u, 1);
                break;
            }
        }
        i.tween = r;
    };
}
function C6(t, n, e) {
    var r, i;
    if ("function" != typeof e) throw new Error;
    return function() {
        var o = x9(this, t), u = o.tween;
        if (u !== r) {
            i = (r = u).slice();
            for(var a = {
                name: n,
                value: e
            }, s = 0, l = i.length; s < l; ++s)if (i[s].name === n) {
                i[s] = a;
                break;
            }
            s === l && i.push(a);
        }
        o.tween = i;
    };
}
function N8(t, n, e) {
    var r = t._id;
    return t.each(function() {
        var t = x9(this, r);
        (t.value || (t.value = {}))[n] = e.apply(this, arguments);
    }), function(t) {
        return A9(t, r).value[n];
    };
}
function S7(t, n) {
    var e;
    return ("number" == typeof n ? X8 : n instanceof y8 ? v8 : (e = y8(n)) ? (n = e, v8) : D8)(t, n);
}
function T7(t) {
    return function() {
        this.removeAttribute(t);
    };
}
function P9(t) {
    return function() {
        this.removeAttributeNS(t.space, t.local);
    };
}
function z9(t, n, e) {
    var r, i, o = e + "";
    return function() {
        var u = this.getAttribute(t);
        return u === o ? null : u === r ? i : i = n(r = u, e);
    };
}
function k7(t, n, e) {
    var r, i, o = e + "";
    return function() {
        var u = this.getAttributeNS(t.space, t.local);
        return u === o ? null : u === r ? i : i = n(r = u, e);
    };
}
function M8(t, n, e) {
    var r, i, o;
    return function() {
        var u, a, s = e(this);
        if (null != s) return (u = this.getAttribute(t)) === (a = s + "") ? null : u === r && a === i ? o : (i = a, o = n(r = u, s));
        this.removeAttribute(t);
    };
}
function O8(t, n, e) {
    var r, i, o;
    return function() {
        var u, a, s = e(this);
        if (null != s) return (u = this.getAttributeNS(t.space, t.local)) === (a = s + "") ? null : u === r && a === i ? o : (i = a, o = n(r = u, s));
        this.removeAttributeNS(t.space, t.local);
    };
}
function V8(t, n) {
    var e, r;
    function i() {
        var i = n.apply(this, arguments);
        return i !== r && (e = (r = i) && function(t, n) {
            return function(e) {
                this.setAttributeNS(t.space, t.local, n.call(this, e));
            };
        }(t, i)), e;
    }
    return i._value = n, i;
}
function $12(t, n) {
    var e, r;
    function i() {
        var i = n.apply(this, arguments);
        return i !== r && (e = (r = i) && function(t, n) {
            return function(e) {
                this.setAttribute(t, n.call(this, e));
            };
        }(t, i)), e;
    }
    return i._value = n, i;
}
function j9(t, n) {
    return function() {
        g9(this, t).delay = +n.apply(this, arguments);
    };
}
function q11(t, n) {
    return n = +n, function() {
        g9(this, t).delay = n;
    };
}
function B7(t, n) {
    return function() {
        x9(this, t).duration = +n.apply(this, arguments);
    };
}
function D10(t, n) {
    return n = +n, function() {
        x9(this, t).duration = n;
    };
}
var F10 = ft2.prototype.constructor;
function G10(t) {
    return function() {
        this.style.removeProperty(t);
    };
}
var H10 = 0;
function I8(t, n, e, r) {
    this._groups = t, this._parents = n, this._name = e, this._id = r;
}
function J9(t) {
    return ft2().transition(t);
}
function K9() {
    return ++H10;
}
var L10 = ft2.prototype;
I8.prototype = J9.prototype = {
    constructor: I8,
    select: function(t) {
        var n = this._name, r = this._id;
        "function" != typeof t && (t = s3(t));
        for(var i = this._groups, o = i.length, u = new Array(o), a = 0; a < o; ++a)for(var s, l, f = i[a], c = f.length, h = u[a] = new Array(c), _ = 0; _ < c; ++_)(s = f[_]) && (l = t.call(s, s.__data__, _, f)) && ("__data__" in s && (l.__data__ = s.__data__), h[_] = l, w9(h[_], n, r, _, h, A9(s, r)));
        return new I8(u, this._parents, n, r);
    },
    selectAll: function(t) {
        var n = this._name, e = this._id;
        "function" != typeof t && (t = l1(t));
        for(var i = this._groups, o = i.length, u = [], a = [], s = 0; s < o; ++s)for(var l, f = i[s], c = f.length, h = 0; h < c; ++h)if (l = f[h]) {
            for(var _, p = t.call(l, l.__data__, h, f), v = A9(l, e), d = 0, m = p.length; d < m; ++d)(_ = p[d]) && w9(_, n, e, d, p, v);
            u.push(p), a.push(l);
        }
        return new I8(u, a, n, e);
    },
    selectChild: L10.selectChild,
    selectChildren: L10.selectChildren,
    filter: function(t) {
        "function" != typeof t && (t = f4(t));
        for(var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o)for(var u, a = e[o], s = a.length, l = i[o] = [], f = 0; f < s; ++f)(u = a[f]) && t.call(u, u.__data__, f, a) && l.push(u);
        return new I8(i, this._parents, this._name, this._id);
    },
    merge: function(t) {
        if (t._id !== this._id) throw new Error;
        for(var n = this._groups, e = t._groups, r = n.length, i = e.length, o = Math.min(r, i), u = new Array(r), a = 0; a < o; ++a)for(var s, l = n[a], f = e[a], c = l.length, h = u[a] = new Array(c), _ = 0; _ < c; ++_)(s = l[_] || f[_]) && (h[_] = s);
        for(; a < r; ++a)u[a] = n[a];
        return new I8(u, this._parents, this._name, this._id);
    },
    selection: function() {
        return new F10(this._groups, this._parents);
    },
    transition: function() {
        for(var t = this._name, n = this._id, e = K9(), r = this._groups, i = r.length, o = 0; o < i; ++o)for(var u, a = r[o], s = a.length, l = 0; l < s; ++l)if (u = a[l]) {
            var f = A9(u, n);
            w9(u, t, e, l, a, {
                time: f.time + f.delay + f.duration,
                delay: 0,
                duration: f.duration,
                ease: f.ease
            });
        }
        return new I8(r, this._parents, t, e);
    },
    call: L10.call,
    nodes: L10.nodes,
    node: L10.node,
    size: L10.size,
    empty: L10.empty,
    each: L10.each,
    on: function(t, n) {
        var e = this._id;
        return arguments.length < 2 ? A9(this.node(), e).on.on(t) : this.each(function(t, n, e) {
            var r, i, o = function(t) {
                return (t + "").trim().split(/^|\s+/).every(function(t) {
                    var n = t.indexOf(".");
                    return n >= 0 && (t = t.slice(0, n)), !t || "start" === t;
                });
            }(n) ? g9 : x9;
            return function() {
                var u = o(this, t), a = u.on;
                a !== r && (i = (r = a).copy()).on(n, e), u.on = i;
            };
        }(e, t, n));
    },
    attr: function(n, e) {
        var r = e5(n), i = "transform" === r ? O7 : S7;
        return this.attrTween(n, "function" == typeof e ? (r.local ? O8 : M8)(r, i, N8(this, "attr." + n, e)) : null == e ? (r.local ? P9 : T7)(r) : (r.local ? k7 : z9)(r, i, e));
    },
    attrTween: function(n, e) {
        var r = "attr." + n;
        if (arguments.length < 2) return (r = this.tween(r)) && r._value;
        if (null == e) return this.tween(r, null);
        if ("function" != typeof e) throw new Error;
        var i = e5(n);
        return this.tween(r, (i.local ? V8 : $12)(i, e));
    },
    style: function(t, n, e) {
        var r = "transform" == (t += "") ? L8 : S7;
        return null == n ? this.styleTween(t, function(t, n) {
            var e, r, i;
            return function() {
                var u = D6(this, t), a = (this.style.removeProperty(t), D6(this, t));
                return u === a ? null : u === e && a === r ? i : i = n(e = u, r = a);
            };
        }(t, r)).on("end.style." + t, G10(t)) : "function" == typeof n ? this.styleTween(t, function(t, n, e) {
            var r, i, u;
            return function() {
                var a = D6(this, t), s = e(this), l = s + "";
                return null == s && (this.style.removeProperty(t), l = s = D6(this, t)), a === l ? null : a === r && l === i ? u : (i = l, u = n(r = a, s));
            };
        }(t, r, N8(this, "style." + t, n))).each(function(t, n) {
            var e, r, i, o, u = "style." + n, a = "end." + u;
            return function() {
                var s = x9(this, t), l = s.on, f = null == s.value[u] ? o || (o = G10(n)) : void 0;
                l === e && i === f || (r = (e = l).copy()).on(a, i = f), s.on = r;
            };
        }(this._id, t)) : this.styleTween(t, function(t, n, e) {
            var r, i, u = e + "";
            return function() {
                var a = D6(this, t);
                return a === u ? null : a === r ? i : i = n(r = a, e);
            };
        }(t, r, n), e).on("end.style." + t, null);
    },
    styleTween: function(t, n, e) {
        var r = "style." + (t += "");
        if (arguments.length < 2) return (r = this.tween(r)) && r._value;
        if (null == n) return this.tween(r, null);
        if ("function" != typeof n) throw new Error;
        return this.tween(r, function(t, n, e) {
            var r, i;
            function o() {
                var o = n.apply(this, arguments);
                return o !== i && (r = (i = o) && function(t, n, e) {
                    return function(r) {
                        this.style.setProperty(t, n.call(this, r), e);
                    };
                }(t, o, e)), r;
            }
            return o._value = n, o;
        }(t, n, null == e ? "" : e));
    },
    text: function(t) {
        return this.tween("text", "function" == typeof t ? function(t) {
            return function() {
                var n = t(this);
                this.textContent = null == n ? "" : n;
            };
        }(N8(this, "text", t)) : function(t) {
            return function() {
                this.textContent = t;
            };
        }(null == t ? "" : t + ""));
    },
    textTween: function(t) {
        var n = "text";
        if (arguments.length < 1) return (n = this.tween(n)) && n._value;
        if (null == t) return this.tween(n, null);
        if ("function" != typeof t) throw new Error;
        return this.tween(n, function(t) {
            var n, e;
            function r() {
                var r = t.apply(this, arguments);
                return r !== e && (n = (e = r) && function(t) {
                    return function(n) {
                        this.textContent = t.call(this, n);
                    };
                }(r)), n;
            }
            return r._value = t, r;
        }(t));
    },
    remove: function() {
        return this.on("end.remove", function(t) {
            return function() {
                var n = this.parentNode;
                for(var e in this.__transition)if (+e !== t) return;
                n && n.removeChild(this);
            };
        }(this._id));
    },
    tween: function(t, n) {
        var e = this._id;
        if (t += "", arguments.length < 2) {
            for(var r, i = A9(this.node(), e).tween, o = 0, u = i.length; o < u; ++o)if ((r = i[o]).name === t) return r.value;
            return null;
        }
        return this.each((null == n ? E7 : C6)(e, t, n));
    },
    delay: function(t) {
        var n = this._id;
        return arguments.length ? this.each(("function" == typeof t ? j9 : q11)(n, t)) : A9(this.node(), n).delay;
    },
    duration: function(t) {
        var n = this._id;
        return arguments.length ? this.each(("function" == typeof t ? B7 : D10)(n, t)) : A9(this.node(), n).duration;
    },
    ease: function(t) {
        var n = this._id;
        return arguments.length ? this.each(function(t, n) {
            if ("function" != typeof n) throw new Error;
            return function() {
                x9(this, t).ease = n;
            };
        }(n, t)) : A9(this.node(), n).ease;
    },
    easeVarying: function(t) {
        if ("function" != typeof t) throw new Error;
        return this.each(function(t, n) {
            return function() {
                var e = n.apply(this, arguments);
                if ("function" != typeof e) throw new Error;
                x9(this, t).ease = e;
            };
        }(this._id, t));
    },
    end: function() {
        var t, n, e = this, r = e._id, i = e.size();
        return new Promise(function(o, u) {
            var a = {
                value: u
            }, s = {
                value: function() {
                    0 == --i && o();
                }
            };
            e.each(function() {
                var e = x9(this, r), i = e.on;
                i !== t && ((n = (t = i).copy())._.cancel.push(a), n._.interrupt.push(a), n._.end.push(s)), e.on = n;
            }), 0 === i && o();
        });
    },
    [Symbol.iterator]: L10[Symbol.iterator]
};
var Q8 = {
    time: null,
    delay: 0,
    duration: 250,
    ease: s8
};
function R9(t, n) {
    for(var e; !(e = t.__transition) || !(e = e[n]);)if (!(t = t.parentNode)) throw new Error(`transition ${n} not found`);
    return e;
}
ft2.prototype.interrupt = function(t) {
    return this.each(function() {
        b10(this, t);
    });
}, ft2.prototype.transition = function(t) {
    var n, e;
    t instanceof I8 ? (n = t._id, t = t._name) : (n = K9(), (e = Q8).time = s7(), t = null == t ? null : t + "");
    for(var r = this._groups, i = r.length, o = 0; o < i; ++o)for(var u, a = r[o], s = a.length, f = 0; f < s; ++f)(u = a[f]) && w9(u, t, n, f, a, e || R9(u, n));
    return new I8(r, this._parents, t, n);
};
const { abs: m9, max: d7, min: v10 } = Math;
function y11(t) {
    return [
        +t[0],
        +t[1]
    ];
}
function b11(t) {
    return [
        y11(t[0]),
        y11(t[1])
    ];
}
({
    name: "x",
    handles: [
        "w",
        "e"
    ].map(K10),
    input: function(t, e) {
        return null == t ? null : [
            [
                +t[0],
                e[0][1]
            ],
            [
                +t[1],
                e[1][1]
            ]
        ];
    },
    output: function(t) {
        return t && [
            t[0][0],
            t[1][0]
        ];
    }
}), ({
    name: "y",
    handles: [
        "n",
        "s"
    ].map(K10),
    input: function(t, e) {
        return null == t ? null : [
            [
                e[0][0],
                +t[0]
            ],
            [
                e[1][0],
                +t[1]
            ]
        ];
    },
    output: function(t) {
        return t && [
            t[0][1],
            t[1][1]
        ];
    }
}), {
    name: "xy",
    handles: [
        "n",
        "w",
        "e",
        "s",
        "nw",
        "ne",
        "sw",
        "se"
    ].map(K10),
    input: function(t) {
        return null == t ? null : b11(t);
    },
    output: function(t) {
        return t;
    }
};
function K10(t) {
    return {
        type: t
    };
}
const t7 = Math.PI, i7 = 2 * t7, s9 = 1e-6, h9 = i7 - s9;
function _6() {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
}
function n8() {
    return new _6;
}
_6.prototype = n8.prototype = {
    constructor: _6,
    moveTo: function(t, i) {
        this._ += "M" + (this._x0 = this._x1 = +t) + "," + (this._y0 = this._y1 = +i);
    },
    closePath: function() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
    },
    lineTo: function(t, i) {
        this._ += "L" + (this._x1 = +t) + "," + (this._y1 = +i);
    },
    quadraticCurveTo: function(t, i, s, h) {
        this._ += "Q" + +t + "," + +i + "," + (this._x1 = +s) + "," + (this._y1 = +h);
    },
    bezierCurveTo: function(t, i, s, h, _, n) {
        this._ += "C" + +t + "," + +i + "," + +s + "," + +h + "," + (this._x1 = +_) + "," + (this._y1 = +n);
    },
    arcTo: function(i, h, _, n, o) {
        i = +i, h = +h, _ = +_, n = +n, o = +o;
        var r = this._x1, a = this._y1, e = _ - i, u = n - h, x = r - i, c = a - h, y = x * x + c * c;
        if (o < 0) throw new Error("negative radius: " + o);
        if (null === this._x1) this._ += "M" + (this._x1 = i) + "," + (this._y1 = h);
        else if (y > s9) if (Math.abs(c * e - u * x) > s9 && o) {
            var f = _ - r, M = n - a, l = e * e + u * u, v = f * f + M * M, p = Math.sqrt(l), b = Math.sqrt(y), w = o * Math.tan((t7 - Math.acos((l + y - v) / (2 * p * b))) / 2), T = w / b, d = w / p;
            Math.abs(T - 1) > s9 && (this._ += "L" + (i + T * x) + "," + (h + T * c)), this._ += "A" + o + "," + o + ",0,0," + +(c * f > x * M) + "," + (this._x1 = i + d * e) + "," + (this._y1 = h + d * u);
        } else this._ += "L" + (this._x1 = i) + "," + (this._y1 = h);
        else ;
    },
    arc: function(_, n, o, r, a, e) {
        _ = +_, n = +n, e = !!e;
        var u = (o = +o) * Math.cos(r), x = o * Math.sin(r), c = _ + u, y = n + x, f = 1 ^ e, M = e ? r - a : a - r;
        if (o < 0) throw new Error("negative radius: " + o);
        null === this._x1 ? this._ += "M" + c + "," + y : (Math.abs(this._x1 - c) > s9 || Math.abs(this._y1 - y) > s9) && (this._ += "L" + c + "," + y), o && (M < 0 && (M = M % i7 + i7), M > h9 ? this._ += "A" + o + "," + o + ",0,1," + f + "," + (_ - u) + "," + (n - x) + "A" + o + "," + o + ",0,1," + f + "," + (this._x1 = c) + "," + (this._y1 = y) : M > s9 && (this._ += "A" + o + "," + o + ",0," + +(M >= t7) + "," + f + "," + (this._x1 = _ + o * Math.cos(a)) + "," + (this._y1 = n + o * Math.sin(a))));
    },
    rect: function(t, i, s, h) {
        this._ += "M" + (this._x0 = this._x1 = +t) + "," + (this._y0 = this._y1 = +i) + "h" + +s + "v" + +h + "h" + -s + "Z";
    },
    toString: function() {
        return this._;
    }
};
Array.prototype.slice;
function t8(t, e, i) {
    t.prototype = e.prototype = i, i.constructor = t;
}
function e8(t, e) {
    var i = Object.create(t.prototype);
    for(var n in e)i[n] = e[n];
    return i;
}
function i8() {}
var n9 = .7, r8 = 1 / n9, a5 = "\\s*([+-]?\\d+)\\s*", s10 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", h10 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", o8 = /^#([0-9a-f]{3,8})$/, l6 = new RegExp(`^rgb\\(${a5},${a5},${a5}\\)$`), u8 = new RegExp(`^rgb\\(${h10},${h10},${h10}\\)$`), c9 = new RegExp(`^rgba\\(${a5},${a5},${a5},${s10}\\)$`), g10 = new RegExp(`^rgba\\(${h10},${h10},${h10},${s10}\\)$`), p9 = new RegExp(`^hsl\\(${s10},${h10},${h10}\\)$`), b12 = new RegExp(`^hsla\\(${s10},${h10},${h10},${s10}\\)$`), d8 = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
};
function f8() {
    return this.rgb().formatHex();
}
function w10() {
    return this.rgb().formatRgb();
}
function y12(t) {
    var e, i;
    return t = (t + "").trim().toLowerCase(), (e = o8.exec(t)) ? (i = e[1].length, e = parseInt(e[1], 16), 6 === i ? m10(e) : 3 === i ? new M9(e >> 8 & 15 | e >> 4 & 240, e >> 4 & 15 | 240 & e, (15 & e) << 4 | 15 & e, 1) : 8 === i ? $13(e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, (255 & e) / 255) : 4 === i ? $13(e >> 12 & 15 | e >> 8 & 240, e >> 8 & 15 | e >> 4 & 240, e >> 4 & 15 | 240 & e, ((15 & e) << 4 | 15 & e) / 255) : null) : (e = l6.exec(t)) ? new M9(e[1], e[2], e[3], 1) : (e = u8.exec(t)) ? new M9(255 * e[1] / 100, 255 * e[2] / 100, 255 * e[3] / 100, 1) : (e = c9.exec(t)) ? $13(e[1], e[2], e[3], e[4]) : (e = g10.exec(t)) ? $13(255 * e[1] / 100, 255 * e[2] / 100, 255 * e[3] / 100, e[4]) : (e = p9.exec(t)) ? E8(e[1], e[2] / 100, e[3] / 100, 1) : (e = b12.exec(t)) ? E8(e[1], e[2] / 100, e[3] / 100, e[4]) : d8.hasOwnProperty(t) ? m10(d8[t]) : "transparent" === t ? new M9(NaN, NaN, NaN, 0) : null;
}
function m10(t) {
    return new M9(t >> 16 & 255, t >> 8 & 255, 255 & t, 1);
}
function $13(t, e, i, n) {
    return n <= 0 && (t = e = i = NaN), new M9(t, e, i, n);
}
function N9(t) {
    return t instanceof i8 || (t = y12(t)), t ? new M9((t = t.rgb()).r, t.g, t.b, t.opacity) : new M9;
}
function k8(t, e, i, n) {
    return 1 === arguments.length ? N9(t) : new M9(t, e, i, null == n ? 1 : n);
}
function M9(t, e, i, n) {
    this.r = +t, this.g = +e, this.b = +i, this.opacity = +n;
}
function v11() {
    return `#${R10(this.r)}${R10(this.g)}${R10(this.b)}`;
}
function x10() {
    const t = q12(this.opacity);
    return `${1 === t ? "rgb(" : "rgba("}${H11(this.r)}, ${H11(this.g)}, ${H11(this.b)}${1 === t ? ")" : `, ${t})`}`;
}
function q12(t) {
    return isNaN(t) ? 1 : Math.max(0, Math.min(1, t));
}
function H11(t) {
    return Math.max(0, Math.min(255, Math.round(t) || 0));
}
function R10(t) {
    return ((t = H11(t)) < 16 ? "0" : "") + t.toString(16);
}
function E8(t, e, i, n) {
    return n <= 0 ? t = e = i = NaN : i <= 0 || i >= 1 ? t = e = NaN : e <= 0 && (t = NaN), new O9(t, e, i, n);
}
function j10(t) {
    if (t instanceof O9) return new O9(t.h, t.s, t.l, t.opacity);
    if (t instanceof i8 || (t = y12(t)), !t) return new O9;
    if (t instanceof O9) return t;
    var e = (t = t.rgb()).r / 255, n = t.g / 255, r = t.b / 255, a = Math.min(e, n, r), s = Math.max(e, n, r), h = NaN, o = s - a, l = (s + a) / 2;
    return o ? (h = e === s ? (n - r) / o + 6 * (n < r) : n === s ? (r - e) / o + 2 : (e - n) / o + 4, o /= l < .5 ? s + a : 2 - s - a, h *= 60) : o = l > 0 && l < 1 ? 0 : h, new O9(h, o, l, t.opacity);
}
function I9(t, e, i, n) {
    return 1 === arguments.length ? j10(t) : new O9(t, e, i, null == n ? 1 : n);
}
function O9(t, e, i, n) {
    this.h = +t, this.s = +e, this.l = +i, this.opacity = +n;
}
function P10(t) {
    return (t = (t || 0) % 360) < 0 ? t + 360 : t;
}
function S8(t) {
    return Math.max(0, Math.min(1, t || 0));
}
function z10(t, e, i) {
    return 255 * (t < 60 ? e + (i - e) * t / 60 : t < 180 ? i : t < 240 ? e + (i - e) * (240 - t) / 60 : e);
}
t8(i8, y12, {
    copy (t) {
        return Object.assign(new this.constructor, this, t);
    },
    displayable () {
        return this.rgb().displayable();
    },
    hex: f8,
    formatHex: f8,
    formatHex8: function() {
        return this.rgb().formatHex8();
    },
    formatHsl: function() {
        return j10(this).formatHsl();
    },
    formatRgb: w10,
    toString: w10
}), t8(M9, k8, e8(i8, {
    brighter (t) {
        return t = null == t ? r8 : Math.pow(r8, t), new M9(this.r * t, this.g * t, this.b * t, this.opacity);
    },
    darker (t) {
        return t = null == t ? n9 : Math.pow(n9, t), new M9(this.r * t, this.g * t, this.b * t, this.opacity);
    },
    rgb () {
        return this;
    },
    clamp () {
        return new M9(H11(this.r), H11(this.g), H11(this.b), q12(this.opacity));
    },
    displayable () {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
    },
    hex: v11,
    formatHex: v11,
    formatHex8: function() {
        return `#${R10(this.r)}${R10(this.g)}${R10(this.b)}${R10(255 * (isNaN(this.opacity) ? 1 : this.opacity))}`;
    },
    formatRgb: x10,
    toString: x10
})), t8(O9, I9, e8(i8, {
    brighter (t) {
        return t = null == t ? r8 : Math.pow(r8, t), new O9(this.h, this.s, this.l * t, this.opacity);
    },
    darker (t) {
        return t = null == t ? n9 : Math.pow(n9, t), new O9(this.h, this.s, this.l * t, this.opacity);
    },
    rgb () {
        var t = this.h % 360 + 360 * (this.h < 0), e = isNaN(t) || isNaN(this.s) ? 0 : this.s, i = this.l, n = i + (i < .5 ? i : 1 - i) * e, r = 2 * i - n;
        return new M9(z10(t >= 240 ? t - 240 : t + 120, r, n), z10(t, r, n), z10(t < 120 ? t + 240 : t - 120, r, n), this.opacity);
    },
    clamp () {
        return new O9(P10(this.h), S8(this.s), S8(this.l), q12(this.opacity));
    },
    displayable () {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
    },
    formatHsl () {
        const t = q12(this.opacity);
        return `${1 === t ? "hsl(" : "hsla("}${P10(this.h)}, ${100 * S8(this.s)}%, ${100 * S8(this.l)}%${1 === t ? ")" : `, ${t})`}`;
    }
}));
const C7 = Math.PI / 180, L11 = 180 / Math.PI, A10 = .96422, B8 = .82521, D11 = 4 / 29, F11 = 6 / 29, G11 = 3 * F11 * F11, J10 = F11 * F11 * F11;
function K11(t) {
    if (t instanceof U7) return new U7(t.l, t.a, t.b, t.opacity);
    if (t instanceof et3) return it5(t);
    t instanceof M9 || (t = N9(t));
    var e, i, n = Y9(t.r), r = Y9(t.g), a = Y9(t.b), s = V9((.2225045 * n + .7168786 * r + .0606169 * a) / 1);
    return n === r && r === a ? e = i = s : (e = V9((.4360747 * n + .3850649 * r + .1430804 * a) / A10), i = V9((.0139322 * n + .0971045 * r + .7141733 * a) / B8)), new U7(116 * s - 16, 500 * (e - s), 200 * (s - i), t.opacity);
}
function T8(t, e, i, n) {
    return 1 === arguments.length ? K11(t) : new U7(t, e, i, null == n ? 1 : n);
}
function U7(t, e, i, n) {
    this.l = +t, this.a = +e, this.b = +i, this.opacity = +n;
}
function V9(t) {
    return t > J10 ? Math.pow(t, 1 / 3) : t / G11 + D11;
}
function W8(t) {
    return t > F11 ? t * t * t : G11 * (t - D11);
}
function X9(t) {
    return 255 * (t <= .0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - .055);
}
function Y9(t) {
    return (t /= 255) <= .04045 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4);
}
function Z9(t) {
    if (t instanceof et3) return new et3(t.h, t.c, t.l, t.opacity);
    if (t instanceof U7 || (t = K11(t)), 0 === t.a && 0 === t.b) return new et3(NaN, 0 < t.l && t.l < 100 ? 0 : NaN, t.l, t.opacity);
    var e = Math.atan2(t.b, t.a) * L11;
    return new et3(e < 0 ? e + 360 : e, Math.sqrt(t.a * t.a + t.b * t.b), t.l, t.opacity);
}
function tt5(t, e, i, n) {
    return 1 === arguments.length ? Z9(t) : new et3(t, e, i, null == n ? 1 : n);
}
function et3(t, e, i, n) {
    this.h = +t, this.c = +e, this.l = +i, this.opacity = +n;
}
function it5(t) {
    if (isNaN(t.h)) return new U7(t.l, 0, 0, t.opacity);
    var e = t.h * C7;
    return new U7(t.l, Math.cos(e) * t.c, Math.sin(e) * t.c, t.opacity);
}
t8(U7, T8, e8(i8, {
    brighter (t) {
        return new U7(this.l + 18 * (null == t ? 1 : t), this.a, this.b, this.opacity);
    },
    darker (t) {
        return new U7(this.l - 18 * (null == t ? 1 : t), this.a, this.b, this.opacity);
    },
    rgb () {
        var t = (this.l + 16) / 116, e = isNaN(this.a) ? t : t + this.a / 500, i = isNaN(this.b) ? t : t - this.b / 200;
        return new M9(X9(3.1338561 * (e = A10 * W8(e)) - 1.6168667 * (t = 1 * W8(t)) - .4906146 * (i = B8 * W8(i))), X9(-.9787684 * e + 1.9161415 * t + .033454 * i), X9(.0719453 * e - .2289914 * t + 1.4052427 * i), this.opacity);
    }
})), t8(et3, tt5, e8(i8, {
    brighter (t) {
        return new et3(this.h, this.c, this.l + 18 * (null == t ? 1 : t), this.opacity);
    },
    darker (t) {
        return new et3(this.h, this.c, this.l - 18 * (null == t ? 1 : t), this.opacity);
    },
    rgb () {
        return it5(this).rgb();
    }
}));
var nt4 = -.14861, rt4 = 1.78277, at4 = -.29227, st4 = -.90649, ht4 = 1.97294, ot4 = ht4 * st4, lt3 = ht4 * rt4, ut3 = rt4 * at4 - st4 * nt4;
function ct3(t, e, i, n) {
    return 1 === arguments.length ? function(t) {
        if (t instanceof gt2) return new gt2(t.h, t.s, t.l, t.opacity);
        t instanceof M9 || (t = N9(t));
        var e = t.r / 255, i = t.g / 255, n = t.b / 255, r = (ut3 * n + ot4 * e - lt3 * i) / (ut3 + ot4 - lt3), a = n - r, s = (ht4 * (i - r) - at4 * a) / st4, h = Math.sqrt(s * s + a * a) / (ht4 * r * (1 - r)), o = h ? Math.atan2(s, a) * L11 - 120 : NaN;
        return new gt2(o < 0 ? o + 360 : o, h, r, t.opacity);
    }(t) : new gt2(t, e, i, null == n ? 1 : n);
}
function gt2(t, e, i, n) {
    this.h = +t, this.s = +e, this.l = +i, this.opacity = +n;
}
t8(gt2, ct3, e8(i8, {
    brighter (t) {
        return t = null == t ? r8 : Math.pow(r8, t), new gt2(this.h, this.s, this.l * t, this.opacity);
    },
    darker (t) {
        return t = null == t ? n9 : Math.pow(n9, t), new gt2(this.h, this.s, this.l * t, this.opacity);
    },
    rgb () {
        var t = isNaN(this.h) ? 0 : (this.h + 120) * C7, e = +this.l, i = isNaN(this.s) ? 0 : this.s * e * (1 - e), n = Math.cos(t), r = Math.sin(t);
        return new M9(255 * (e + i * (nt4 * n + rt4 * r)), 255 * (e + i * (at4 * n + st4 * r)), 255 * (e + i * (ht4 * n)), this.opacity);
    }
}));
function r9(t, n) {
    return null == t || null == n ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function o9(t, n) {
    return null == t || null == n ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function e9(t) {
    let n, e, i;
    function u(t, r, o = 0, f = t.length) {
        if (o < f) {
            if (0 !== n(r, r)) return f;
            do {
                const n = o + f >>> 1;
                e(t[n], r) < 0 ? o = n + 1 : f = n;
            }while (o < f)
        }
        return o;
    }
    return 2 !== t.length ? (n = r9, e = (n, o)=>r9(t(n), o), i = (n, r)=>t(n) - r) : (n = t === r9 || t === o9 ? t : f9, e = t, i = t), {
        left: u,
        center: function(t, n, r = 0, o = t.length) {
            const e = u(t, n, r, o - 1);
            return e > r && i(t[e - 1], n) > -i(t[e], n) ? e - 1 : e;
        },
        right: function(t, r, o = 0, f = t.length) {
            if (o < f) {
                if (0 !== n(r, r)) return f;
                do {
                    const n = o + f >>> 1;
                    e(t[n], r) <= 0 ? o = n + 1 : f = n;
                }while (o < f)
            }
            return o;
        }
    };
}
function f9() {
    return 0;
}
function i9(t) {
    return null === t ? NaN : +t;
}
const l7 = e9(r9), a6 = l7.right, c10 = l7.left, s11 = e9(i9).center;
const y13 = p10(v12), d9 = p10(function(t) {
    const n = v12(t);
    return (t, r, o, e, f)=>{
        n(t, r, (o <<= 2) + 0, (e <<= 2) + 0, f <<= 2), n(t, r, o + 1, e + 1, f), n(t, r, o + 2, e + 2, f), n(t, r, o + 3, e + 3, f);
    };
});
function p10(t) {
    return function(n, r, o = r) {
        if (!((r = +r) >= 0)) throw new RangeError("invalid rx");
        if (!((o = +o) >= 0)) throw new RangeError("invalid ry");
        let { data: e, width: f, height: i } = n;
        if (!((f = Math.floor(f)) >= 0)) throw new RangeError("invalid width");
        if (!((i = Math.floor(void 0 !== i ? i : e.length / f)) >= 0)) throw new RangeError("invalid height");
        if (!f || !i || !r && !o) return n;
        const u = r && t(r), l = o && t(o), a = e.slice();
        return u && l ? (M10(u, a, e, f, i), M10(u, e, a, f, i), M10(u, a, e, f, i), m11(l, e, a, f, i), m11(l, a, e, f, i), m11(l, e, a, f, i)) : u ? (M10(u, e, a, f, i), M10(u, a, e, f, i), M10(u, e, a, f, i)) : l && (m11(l, e, a, f, i), m11(l, a, e, f, i), m11(l, e, a, f, i)), n;
    };
}
function M10(t, n, r, o, e) {
    for(let f = 0, i = o * e; f < i;)t(n, r, f, f += o, 1);
}
function m11(t, n, r, o, e) {
    for(let f = 0, i = o * e; f < o; ++f)t(n, r, f, f + i, o);
}
function v12(t) {
    const n = Math.floor(t);
    if (n === t) return function(t) {
        const n = 2 * t + 1;
        return (r, o, e, f, i)=>{
            if (!((f -= i) >= e)) return;
            let u = t * o[e];
            const l = i * t;
            for(let t = e, n = e + l; t < n; t += i)u += o[Math.min(f, t)];
            for(let t = e, a = f; t <= a; t += i)u += o[Math.min(f, t + l)], r[t] = u / n, u -= o[Math.max(e, t - l)];
        };
    }(t);
    const r = t - n, o = 2 * t + 1;
    return (t, e, f, i, u)=>{
        if (!((i -= u) >= f)) return;
        let l = n * e[f];
        const a = u * n, c = a + u;
        for(let t = f, n = f + a; t < n; t += u)l += e[Math.min(i, t)];
        for(let n = f, s = i; n <= s; n += u)l += e[Math.min(i, n + a)], t[n] = (l + r * (e[Math.max(f, n - c)] + e[Math.min(i, n + c)])) / o, l -= e[Math.max(f, n - a)];
    };
}
function w11(t, n) {
    let r = 0;
    if (void 0 === n) for (let n of t)null != n && (n = +n) >= n && ++r;
    else {
        let o = -1;
        for (let e of t)null != (e = n(e, ++o, t)) && (e = +e) >= e && ++r;
    }
    return r;
}
function T9(t, n) {
    let r, o;
    if (void 0 === n) for (const n of t)null != n && (void 0 === r ? n >= n && (r = o = n) : (r > n && (r = n), o < n && (o = n)));
    else {
        let e = -1;
        for (let f of t)null != (f = n(f, ++e, t)) && (void 0 === r ? f >= f && (r = o = f) : (r > f && (r = f), o < f && (o = f)));
    }
    return [
        r,
        o
    ];
}
Array.prototype.slice;
var X10 = Math.sqrt(50), Y10 = Math.sqrt(10), Z10 = Math.sqrt(2);
function $14(t, n, r) {
    var o, e, f, i, u = -1;
    if (r = +r, (t = +t) === (n = +n) && r > 0) return [
        t
    ];
    if ((o = n < t) && (e = t, t = n, n = e), 0 === (i = tt6(t, n, r)) || !isFinite(i)) return [];
    if (i > 0) {
        let r = Math.round(t / i), o = Math.round(n / i);
        for(r * i < t && ++r, o * i > n && --o, f = new Array(e = o - r + 1); ++u < e;)f[u] = (r + u) * i;
    } else {
        i = -i;
        let r = Math.round(t * i), o = Math.round(n * i);
        for(r / i < t && ++r, o / i > n && --o, f = new Array(e = o - r + 1); ++u < e;)f[u] = (r + u) / i;
    }
    return o && f.reverse(), f;
}
function tt6(t, n, r) {
    var o = (n - t) / Math.max(0, r), e = Math.floor(Math.log(o) / Math.LN10), f = o / Math.pow(10, e);
    return e >= 0 ? (f >= X10 ? 10 : f >= Y10 ? 5 : f >= Z10 ? 2 : 1) * Math.pow(10, e) : -Math.pow(10, -e) / (f >= X10 ? 10 : f >= Y10 ? 5 : f >= Z10 ? 2 : 1);
}
function rt5(t, n, r) {
    let o;
    for(;;){
        const e = tt6(t, n, r);
        if (e === o || 0 === e || !isFinite(e)) return [
            t,
            n
        ];
        e > 0 ? (t = Math.floor(t / e) * e, n = Math.ceil(n / e) * e) : e < 0 && (t = Math.ceil(t * e) / e, n = Math.floor(n * e) / e), o = e;
    }
}
function ot5(t) {
    return Math.ceil(Math.log(w11(t)) / Math.LN2) + 1;
}
function ft3(t, n) {
    let r;
    if (void 0 === n) for (const n of t)null != n && (r < n || void 0 === r && n >= n) && (r = n);
    else {
        let o = -1;
        for (let e of t)null != (e = n(e, ++o, t)) && (r < e || void 0 === r && e >= e) && (r = e);
    }
    return r;
}
qt2(Math.random);
function qt2(t) {
    return function(n, r = 0, o = n.length) {
        let e = o - (r = +r);
        for(; e;){
            const o = t() * e-- | 0, f = n[e + r];
            n[e + r] = n[o + r], n[o + r] = f;
        }
        return n;
    };
}
var u9 = Array.prototype.slice;
function a7(r, n) {
    return r - n;
}
var f10 = (r)=>()=>r;
function c11(r, n) {
    for(var t, o = -1, e = n.length; ++o < e;)if (t = h11(r, n[o])) return t;
    return 0;
}
function h11(r, n) {
    for(var t = n[0], o = n[1], e = -1, i = 0, u = r.length, a = u - 1; i < u; a = i++){
        var f = r[i], c = f[0], h = f[1], l = r[a], d = l[0], g = l[1];
        if (s12(f, l, n)) return 0;
        h > o != g > o && t < (d - c) * (o - h) / (g - h) + c && (e = -e);
    }
    return e;
}
function s12(r, n, t) {
    var o, e, i, u;
    return function(r, n, t) {
        return (n[0] - r[0]) * (t[1] - r[1]) == (t[0] - r[0]) * (n[1] - r[1]);
    }(r, n, t) && (e = r[o = +(r[0] === n[0])], i = t[o], u = n[o], e <= i && i <= u || u <= i && i <= e);
}
function l8() {}
var d10 = [
    [],
    [
        [
            [
                1,
                1.5
            ],
            [
                .5,
                1
            ]
        ]
    ],
    [
        [
            [
                1.5,
                1
            ],
            [
                1,
                1.5
            ]
        ]
    ],
    [
        [
            [
                1.5,
                1
            ],
            [
                .5,
                1
            ]
        ]
    ],
    [
        [
            [
                1,
                .5
            ],
            [
                1.5,
                1
            ]
        ]
    ],
    [
        [
            [
                1,
                1.5
            ],
            [
                .5,
                1
            ]
        ],
        [
            [
                1,
                .5
            ],
            [
                1.5,
                1
            ]
        ]
    ],
    [
        [
            [
                1,
                .5
            ],
            [
                1,
                1.5
            ]
        ]
    ],
    [
        [
            [
                1,
                .5
            ],
            [
                .5,
                1
            ]
        ]
    ],
    [
        [
            [
                .5,
                1
            ],
            [
                1,
                .5
            ]
        ]
    ],
    [
        [
            [
                1,
                1.5
            ],
            [
                1,
                .5
            ]
        ]
    ],
    [
        [
            [
                .5,
                1
            ],
            [
                1,
                .5
            ]
        ],
        [
            [
                1.5,
                1
            ],
            [
                1,
                1.5
            ]
        ]
    ],
    [
        [
            [
                1.5,
                1
            ],
            [
                1,
                .5
            ]
        ]
    ],
    [
        [
            [
                .5,
                1
            ],
            [
                1.5,
                1
            ]
        ]
    ],
    [
        [
            [
                1,
                1.5
            ],
            [
                1.5,
                1
            ]
        ]
    ],
    [
        [
            [
                .5,
                1
            ],
            [
                1,
                1.5
            ]
        ]
    ],
    []
];
function g11() {
    var e = 1, i = 1, h = ot5, s = A;
    function g(r) {
        var e = h(r);
        if (Array.isArray(e)) e = e.slice().sort(a7);
        else {
            const i = T9(r, v13);
            for(e = $14(...rt5(i[0], i[1], e), e); e[e.length - 1] >= i[1];)e.pop();
            for(; e[1] < i[0];)e.shift();
        }
        return e.map((n)=>E(r, n));
    }
    function E(r, n) {
        const t = null == n ? NaN : +n;
        if (isNaN(t)) throw new Error(`invalid value: ${n}`);
        var o = [], u = [];
        return function(r, n, t) {
            var o, u, a, f, c, h, s = new Array, l = new Array;
            o = u = -1, f = p11(r[0], n), d10[f << 1].forEach(g);
            for(; ++o < e - 1;)a = f, f = p11(r[o + 1], n), d10[a | f << 1].forEach(g);
            d10[f | 0].forEach(g);
            for(; ++u < i - 1;){
                for(o = -1, f = p11(r[u * e + e], n), c = p11(r[u * e], n), d10[f << 1 | c << 2].forEach(g); ++o < e - 1;)a = f, f = p11(r[u * e + e + o + 1], n), h = c, c = p11(r[u * e + o + 1], n), d10[a | f << 1 | c << 2 | h << 3].forEach(g);
                d10[f | c << 3].forEach(g);
            }
            o = -1, c = r[u * e] >= n, d10[c << 2].forEach(g);
            for(; ++o < e - 1;)h = c, c = p11(r[u * e + o + 1], n), d10[c << 2 | h << 3].forEach(g);
            function g(r) {
                var n, e, i = [
                    r[0][0] + o,
                    r[0][1] + u
                ], a = [
                    r[1][0] + o,
                    r[1][1] + u
                ], f = M(i), c = M(a);
                (n = l[f]) ? (e = s[c]) ? (delete l[n.end], delete s[e.start], n === e ? (n.ring.push(a), t(n.ring)) : s[n.start] = l[e.end] = {
                    start: n.start,
                    end: e.end,
                    ring: n.ring.concat(e.ring)
                }) : (delete l[n.end], n.ring.push(a), l[n.end = c] = n) : (n = s[c]) ? (e = l[f]) ? (delete s[n.start], delete l[e.end], n === e ? (n.ring.push(a), t(n.ring)) : s[e.start] = l[n.end] = {
                    start: e.start,
                    end: n.end,
                    ring: e.ring.concat(n.ring)
                }) : (delete s[n.start], n.ring.unshift(i), s[n.start = f] = n) : s[f] = l[c] = {
                    start: f,
                    end: c,
                    ring: [
                        i,
                        a
                    ]
                };
            }
            d10[c << 3].forEach(g);
        }(r, t, function(n) {
            s(n, r, t), function(r) {
                for(var n = 0, t = r.length, o = r[t - 1][1] * r[0][0] - r[t - 1][0] * r[0][1]; ++n < t;)o += r[n - 1][1] * r[n][0] - r[n - 1][0] * r[n][1];
                return o;
            }(n) > 0 ? o.push([
                n
            ]) : u.push(n);
        }), u.forEach(function(r) {
            for(var n, t = 0, e = o.length; t < e; ++t)if (-1 !== c11((n = o[t])[0], r)) return void n.push(r);
        }), {
            type: "MultiPolygon",
            value: n,
            coordinates: o
        };
    }
    function M(r) {
        return 2 * r[0] + r[1] * (e + 1) * 4;
    }
    function A(r, n, t) {
        r.forEach(function(r) {
            var o = r[0], u = r[1], a = 0 | o, f = 0 | u, c = y14(n[f * e + a]);
            o > 0 && o < e && a === o && (r[0] = w12(o, y14(n[f * e + a - 1]), c, t)), u > 0 && u < i && f === u && (r[1] = w12(u, y14(n[(f - 1) * e + a]), c, t));
        });
    }
    return g.contour = E, g.size = function(r) {
        if (!arguments.length) return [
            e,
            i
        ];
        var n = Math.floor(r[0]), t = Math.floor(r[1]);
        if (!(n >= 0 && t >= 0)) throw new Error("invalid size");
        return e = n, i = t, g;
    }, g.thresholds = function(r) {
        return arguments.length ? (h = "function" == typeof r ? r : Array.isArray(r) ? f10(u9.call(r)) : f10(r), g) : h;
    }, g.smooth = function(r) {
        return arguments.length ? (s = r ? A : l8, g) : s === A;
    }, g;
}
function v13(r) {
    return isFinite(r) ? r : NaN;
}
function p11(r, n) {
    return null != r && +r >= n;
}
function y14(r) {
    return null == r || isNaN(r = +r) ? -1 / 0 : r;
}
function w12(r, n, t, o) {
    const e = o - n, i = t - n, u = isFinite(e) || isFinite(i) ? e / i : Math.sign(e) / Math.sign(i);
    return isNaN(u) ? r : r + u - .5;
}
function E9(r) {
    return r[0];
}
function M11(r) {
    return r[1];
}
function A11() {
    return 1;
}
function N10() {
    var r = E9, n = M11, o = A11, a = 960, c = 500, h = 20, s = 2, l = 3 * h, d = a + 2 * l >> s, v = c + 2 * l >> s, p = f10(20);
    function y(t) {
        var i = new Float32Array(d * v), u = Math.pow(2, -s), a = -1;
        for (const e of t){
            var f = (r(e, ++a, t) + l) * u, c = (n(e, a, t) + l) * u, g = +o(e, a, t);
            if (g && f >= 0 && f < d && c >= 0 && c < v) {
                var p = Math.floor(f), y = Math.floor(c), w = f - p - .5, E = c - y - .5;
                i[p + y * d] += (1 - w) * (1 - E) * g, i[p + 1 + y * d] += w * (1 - E) * g, i[p + 1 + (y + 1) * d] += w * E * g, i[p + (y + 1) * d] += (1 - w) * E * g;
            }
        }
        return y13({
            data: i,
            width: d,
            height: v
        }, h * u), i;
    }
    function w(r) {
        var n = y(r), o = p(n), e = Math.pow(2, 2 * s);
        return Array.isArray(o) || (o = $14(Number.MIN_VALUE, ft3(n) / e, o)), g11().size([
            d,
            v
        ]).thresholds(o.map((r)=>r * e))(n).map((r, n)=>(r.value = +o[n], N(r)));
    }
    function N(r) {
        return r.coordinates.forEach(m), r;
    }
    function m(r) {
        r.forEach(z);
    }
    function z(r) {
        r.forEach(b);
    }
    function b(r) {
        r[0] = r[0] * Math.pow(2, s) - l, r[1] = r[1] * Math.pow(2, s) - l;
    }
    function x() {
        return d = a + 2 * (l = 3 * h) >> s, v = c + 2 * l >> s, w;
    }
    return w.contours = function(r) {
        var n = y(r), t = g11().size([
            d,
            v
        ]), o = Math.pow(2, 2 * s), e = (r)=>{
            r = +r;
            var e = N(t.contour(n, r * o));
            return e.value = r, e;
        };
        return Object.defineProperty(e, "max", {
            get: ()=>ft3(n) / o
        }), e;
    }, w.x = function(n) {
        return arguments.length ? (r = "function" == typeof n ? n : f10(+n), w) : r;
    }, w.y = function(r) {
        return arguments.length ? (n = "function" == typeof r ? r : f10(+r), w) : n;
    }, w.weight = function(r) {
        return arguments.length ? (o = "function" == typeof r ? r : f10(+r), w) : o;
    }, w.size = function(r) {
        if (!arguments.length) return [
            a,
            c
        ];
        var n = +r[0], t = +r[1];
        if (!(n >= 0 && t >= 0)) throw new Error("invalid size");
        return a = n, c = t, x();
    }, w.cellSize = function(r) {
        if (!arguments.length) return 1 << s;
        if (!((r = +r) >= 1)) throw new Error("invalid cell size");
        return s = Math.floor(Math.log(r) / Math.LN2), x();
    }, w.thresholds = function(r) {
        return arguments.length ? (p = "function" == typeof r ? r : Array.isArray(r) ? f10(u9.call(r)) : f10(r), w) : p;
    }, w.bandwidth = function(r) {
        if (!arguments.length) return Math.sqrt(h * (h + 1));
        if (!((r = +r) >= 0)) throw new Error("invalid bandwidth");
        return h = (Math.sqrt(4 * r * r + 1) - 1) / 2, x();
    }, w;
}
const t9 = 11102230246251565e-32, n10 = 134217729, r10 = (3 + 8 * t9) * t9;
function s13(t, n, r, s, a) {
    let e, o, c, u, f = n[0], i = s[0], b = 0, h = 0;
    i > f == i > -f ? (e = f, f = n[++b]) : (e = i, i = s[++h]);
    let M = 0;
    if (b < t && h < r) for(i > f == i > -f ? (o = f + e, c = e - (o - f), f = n[++b]) : (o = i + e, c = e - (o - i), i = s[++h]), e = o, 0 !== c && (a[M++] = c); b < t && h < r;)i > f == i > -f ? (o = e + f, u = o - e, c = e - (o - u) + (f - u), f = n[++b]) : (o = e + i, u = o - e, c = e - (o - u) + (i - u), i = s[++h]), e = o, 0 !== c && (a[M++] = c);
    for(; b < t;)o = e + f, u = o - e, c = e - (o - u) + (f - u), f = n[++b], e = o, 0 !== c && (a[M++] = c);
    for(; h < r;)o = e + i, u = o - e, c = e - (o - u) + (i - u), i = s[++h], e = o, 0 !== c && (a[M++] = c);
    return 0 === e && 0 !== M || (a[M++] = e), M;
}
function c12(t, n) {
    let r = n[0];
    for(let s = 1; s < t; s++)r += n[s];
    return r;
}
function u10(t) {
    return new Float64Array(t);
}
const f11 = u10(4), i10 = u10(8), b13 = u10(12), h12 = u10(16), M12 = u10(4);
function l9(t, a, e, o, u, l) {
    const p = (a - l) * (e - u), x = (t - u) * (o - l), d = p - x;
    if (0 === p || 0 === x || p > 0 != x > 0) return d;
    const w = Math.abs(p + x);
    return Math.abs(d) >= 33306690738754716e-32 * w ? d : -function(t, a, e, o, u, l, p) {
        let x, d, w, y, A, F, g, j, k, m, q, v, z, B, C, D, E, G;
        const H = t - u, I = e - u, J = a - l, K = o - l;
        B = H * K, F = n10 * H, g = F - (F - H), j = H - g, F = n10 * K, k = F - (F - K), m = K - k, C = j * m - (B - g * k - j * k - g * m), D = J * I, F = n10 * J, g = F - (F - J), j = J - g, F = n10 * I, k = F - (F - I), m = I - k, E = j * m - (D - g * k - j * k - g * m), q = C - E, A = C - q, f11[0] = C - (q + A) + (A - E), v = B + q, A = v - B, z = B - (v - A) + (q - A), q = z - D, A = z - q, f11[1] = z - (q + A) + (A - D), G = v + q, A = G - v, f11[2] = v - (G - A) + (q - A), f11[3] = G;
        let L = c12(4, f11), N = 22204460492503146e-32 * p;
        if (L >= N || -L >= N) return L;
        if (A = t - H, x = t - (H + A) + (A - u), A = e - I, w = e - (I + A) + (A - u), A = a - J, d = a - (J + A) + (A - l), A = o - K, y = o - (K + A) + (A - l), 0 === x && 0 === d && 0 === w && 0 === y) return L;
        if (N = 11093356479670487e-47 * p + r10 * Math.abs(L), L += H * y + K * x - (J * w + I * d), L >= N || -L >= N) return L;
        B = x * K, F = n10 * x, g = F - (F - x), j = x - g, F = n10 * K, k = F - (F - K), m = K - k, C = j * m - (B - g * k - j * k - g * m), D = d * I, F = n10 * d, g = F - (F - d), j = d - g, F = n10 * I, k = F - (F - I), m = I - k, E = j * m - (D - g * k - j * k - g * m), q = C - E, A = C - q, M12[0] = C - (q + A) + (A - E), v = B + q, A = v - B, z = B - (v - A) + (q - A), q = z - D, A = z - q, M12[1] = z - (q + A) + (A - D), G = v + q, A = G - v, M12[2] = v - (G - A) + (q - A), M12[3] = G;
        const O = s13(4, f11, 4, M12, i10);
        B = H * y, F = n10 * H, g = F - (F - H), j = H - g, F = n10 * y, k = F - (F - y), m = y - k, C = j * m - (B - g * k - j * k - g * m), D = J * w, F = n10 * J, g = F - (F - J), j = J - g, F = n10 * w, k = F - (F - w), m = w - k, E = j * m - (D - g * k - j * k - g * m), q = C - E, A = C - q, M12[0] = C - (q + A) + (A - E), v = B + q, A = v - B, z = B - (v - A) + (q - A), q = z - D, A = z - q, M12[1] = z - (q + A) + (A - D), G = v + q, A = G - v, M12[2] = v - (G - A) + (q - A), M12[3] = G;
        const P = s13(O, i10, 4, M12, b13);
        B = x * y, F = n10 * x, g = F - (F - x), j = x - g, F = n10 * y, k = F - (F - y), m = y - k, C = j * m - (B - g * k - j * k - g * m), D = d * w, F = n10 * d, g = F - (F - d), j = d - g, F = n10 * w, k = F - (F - w), m = w - k, E = j * m - (D - g * k - j * k - g * m), q = C - E, A = C - q, M12[0] = C - (q + A) + (A - E), v = B + q, A = v - B, z = B - (v - A) + (q - A), q = z - D, A = z - q, M12[1] = z - (q + A) + (A - D), G = v + q, A = G - v, M12[2] = v - (G - A) + (q - A), M12[3] = G;
        const Q = s13(P, b13, 4, M12, h12);
        return h12[Q - 1];
    }(t, a, e, o, u, l, w);
}
u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(8), u10(8), u10(8), u10(4), u10(8), u10(8), u10(8), u10(12);
u10(192), u10(192);
u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(8), u10(8), u10(8), u10(8), u10(8), u10(8), u10(8), u10(8), u10(8), u10(4), u10(4), u10(4), u10(8), u10(16), u10(16), u10(16), u10(32), u10(32), u10(48), u10(64);
u10(1152), u10(1152);
u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(4), u10(24), u10(24), u10(24), u10(24), u10(24), u10(24), u10(24), u10(24), u10(24), u10(24), u10(1152), u10(1152), u10(1152), u10(1152), u10(1152), u10(2304), u10(2304), u10(3456), u10(5760), u10(8), u10(8), u10(8), u10(16), u10(24), u10(48), u10(48), u10(96), u10(192), u10(384), u10(384), u10(384), u10(768);
u10(96), u10(96), u10(96), u10(1152);
const s14 = Math.pow(2, -52), i11 = new Uint32Array(512);
class e10 {
    static from(t, s = o10, i = _7) {
        const h = t.length, n = new Float64Array(2 * h);
        for(let e = 0; e < h; e++){
            const h = t[e];
            n[2 * e] = s(h), n[2 * e + 1] = i(h);
        }
        return new e10(n);
    }
    constructor(t){
        const s = t.length >> 1;
        if (s > 0 && "number" != typeof t[0]) throw new Error("Expected coords to contain numbers.");
        this.coords = t;
        const i = Math.max(2 * s - 5, 0);
        this._triangles = new Uint32Array(3 * i), this._halfedges = new Int32Array(3 * i), this._hashSize = Math.ceil(Math.sqrt(s)), this._hullPrev = new Uint32Array(s), this._hullNext = new Uint32Array(s), this._hullTri = new Uint32Array(s), this._hullHash = new Int32Array(this._hashSize).fill(-1), this._ids = new Uint32Array(s), this._dists = new Float64Array(s), this.update();
    }
    update() {
        const { coords: i, _hullPrev: e, _hullNext: n, _hullTri: a, _hullHash: o } = this, _ = i.length >> 1;
        let c = 1 / 0, f = 1 / 0, u = -1 / 0, d = -1 / 0;
        for(let t = 0; t < _; t++){
            const s = i[2 * t], e = i[2 * t + 1];
            s < c && (c = s), e < f && (f = e), s > u && (u = s), e > d && (d = e), this._ids[t] = t;
        }
        const g = (c + u) / 2, y = (f + d) / 2;
        let w, b, A, k = 1 / 0;
        for(let t = 0; t < _; t++){
            const s = h13(g, y, i[2 * t], i[2 * t + 1]);
            s < k && (w = t, k = s);
        }
        const S = i[2 * w], x = i[2 * w + 1];
        k = 1 / 0;
        for(let t = 0; t < _; t++){
            if (t === w) continue;
            const s = h13(S, x, i[2 * t], i[2 * t + 1]);
            s < k && s > 0 && (b = t, k = s);
        }
        let z = i[2 * b], U = i[2 * b + 1], p = 1 / 0;
        for(let t = 0; t < _; t++){
            if (t === w || t === b) continue;
            const s = r11(S, x, z, U, i[2 * t], i[2 * t + 1]);
            s < p && (A = t, p = s);
        }
        let M = i[2 * A], T = i[2 * A + 1];
        if (p === 1 / 0) {
            for(let t = 0; t < _; t++)this._dists[t] = i[2 * t] - i[0] || i[2 * t + 1] - i[1];
            l10(this._ids, this._dists, 0, _ - 1);
            const t = new Uint32Array(_);
            let s = 0;
            for(let i = 0, e = -1 / 0; i < _; i++){
                const h = this._ids[i];
                this._dists[h] > e && (t[s++] = h, e = this._dists[h]);
            }
            return this.hull = t.subarray(0, s), this.triangles = new Uint32Array(0), void (this.halfedges = new Uint32Array(0));
        }
        if (l9(S, x, z, U, M, T) < 0) {
            const t = b, s = z, i = U;
            b = A, z = M, U = T, A = t, M = s, T = i;
        }
        const m = function(t, s, i, e, h, n) {
            const r = i - t, l = e - s, a = h - t, o = n - s, _ = r * r + l * l, c = a * a + o * o, f = .5 / (r * o - l * a);
            return {
                x: t + (o * _ - l * c) * f,
                y: s + (r * c - a * _) * f
            };
        }(S, x, z, U, M, T);
        this._cx = m.x, this._cy = m.y;
        for(let t = 0; t < _; t++)this._dists[t] = h13(i[2 * t], i[2 * t + 1], m.x, m.y);
        l10(this._ids, this._dists, 0, _ - 1), this._hullStart = w;
        let K = 3;
        n[w] = e[A] = b, n[b] = e[w] = A, n[A] = e[b] = w, a[w] = 0, a[b] = 1, a[A] = 2, o.fill(-1), o[this._hashKey(S, x)] = w, o[this._hashKey(z, U)] = b, o[this._hashKey(M, T)] = A, this.trianglesLen = 0, this._addTriangle(w, b, A, -1, -1, -1);
        for(let h, r, l = 0; l < this._ids.length; l++){
            const _ = this._ids[l], c = i[2 * _], f = i[2 * _ + 1];
            if (l > 0 && Math.abs(c - h) <= s14 && Math.abs(f - r) <= s14) continue;
            if (h = c, r = f, _ === w || _ === b || _ === A) continue;
            let u = 0;
            for(let t = 0, s = this._hashKey(c, f); t < this._hashSize && (u = o[(s + t) % this._hashSize], -1 === u || u === n[u]); t++);
            u = e[u];
            let d, g = u;
            for(; d = n[g], l9(c, f, i[2 * g], i[2 * g + 1], i[2 * d], i[2 * d + 1]) >= 0;)if (g = d, g === u) {
                g = -1;
                break;
            }
            if (-1 === g) continue;
            let y = this._addTriangle(g, _, n[g], -1, -1, a[g]);
            a[_] = this._legalize(y + 2), a[g] = y, K++;
            let k = n[g];
            for(; d = n[k], l9(c, f, i[2 * k], i[2 * k + 1], i[2 * d], i[2 * d + 1]) < 0;)y = this._addTriangle(k, _, d, a[_], -1, a[k]), a[_] = this._legalize(y + 2), n[k] = k, K--, k = d;
            if (g === u) for(; d = e[g], l9(c, f, i[2 * d], i[2 * d + 1], i[2 * g], i[2 * g + 1]) < 0;)y = this._addTriangle(d, _, g, -1, a[g], a[d]), this._legalize(y + 2), a[d] = y, n[g] = g, K--, g = d;
            this._hullStart = e[_] = g, n[g] = e[k] = _, n[_] = k, o[this._hashKey(c, f)] = _, o[this._hashKey(i[2 * g], i[2 * g + 1])] = g;
        }
        this.hull = new Uint32Array(K);
        for(let t = 0, s = this._hullStart; t < K; t++)this.hull[t] = s, s = n[s];
        this.triangles = this._triangles.subarray(0, this.trianglesLen), this.halfedges = this._halfedges.subarray(0, this.trianglesLen);
    }
    _hashKey(t, s) {
        return Math.floor(function(t, s) {
            const i = t / (Math.abs(t) + Math.abs(s));
            return (s > 0 ? 3 - i : 1 + i) / 4;
        }(t - this._cx, s - this._cy) * this._hashSize) % this._hashSize;
    }
    _legalize(t) {
        const { _triangles: s, _halfedges: e, coords: h } = this;
        let r = 0, l = 0;
        for(;;){
            const a = e[t], o = t - t % 3;
            if (l = o + (t + 2) % 3, -1 === a) {
                if (0 === r) break;
                t = i11[--r];
                continue;
            }
            const _ = a - a % 3, c = o + (t + 1) % 3, f = _ + (a + 2) % 3, u = s[l], d = s[t], g = s[c], y = s[f];
            if (n11(h[2 * u], h[2 * u + 1], h[2 * d], h[2 * d + 1], h[2 * g], h[2 * g + 1], h[2 * y], h[2 * y + 1])) {
                s[t] = y, s[a] = u;
                const h = e[f];
                if (-1 === h) {
                    let s = this._hullStart;
                    do {
                        if (this._hullTri[s] === f) {
                            this._hullTri[s] = t;
                            break;
                        }
                        s = this._hullPrev[s];
                    }while (s !== this._hullStart)
                }
                this._link(t, h), this._link(a, e[l]), this._link(l, f);
                const n = _ + (a + 1) % 3;
                r < i11.length && (i11[r++] = n);
            } else {
                if (0 === r) break;
                t = i11[--r];
            }
        }
        return l;
    }
    _link(t, s) {
        this._halfedges[t] = s, -1 !== s && (this._halfedges[s] = t);
    }
    _addTriangle(t, s, i, e, h, n) {
        const r = this.trianglesLen;
        return this._triangles[r] = t, this._triangles[r + 1] = s, this._triangles[r + 2] = i, this._link(r, e), this._link(r + 1, h), this._link(r + 2, n), this.trianglesLen += 3, r;
    }
}
function h13(t, s, i, e) {
    const h = t - i, n = s - e;
    return h * h + n * n;
}
function n11(t, s, i, e, h, n, r, l) {
    const a = t - r, o = s - l, _ = i - r, c = e - l, f = h - r, u = n - l, d = _ * _ + c * c, g = f * f + u * u;
    return a * (c * g - d * u) - o * (_ * g - d * f) + (a * a + o * o) * (_ * u - c * f) < 0;
}
function r11(t, s, i, e, h, n) {
    const r = i - t, l = e - s, a = h - t, o = n - s, _ = r * r + l * l, c = a * a + o * o, f = .5 / (r * o - l * a), u = (o * _ - l * c) * f, d = (r * c - a * _) * f;
    return u * u + d * d;
}
function l10(t, s, i, e) {
    if (e - i <= 20) for(let h = i + 1; h <= e; h++){
        const e = t[h], n = s[e];
        let r = h - 1;
        for(; r >= i && s[t[r]] > n;)t[r + 1] = t[r--];
        t[r + 1] = e;
    }
    else {
        let h = i + 1, n = e;
        a8(t, i + e >> 1, h), s[t[i]] > s[t[e]] && a8(t, i, e), s[t[h]] > s[t[e]] && a8(t, h, e), s[t[i]] > s[t[h]] && a8(t, i, h);
        const r = t[h], o = s[r];
        for(;;){
            do {
                h++;
            }while (s[t[h]] < o)
            do {
                n--;
            }while (s[t[n]] > o)
            if (n < h) break;
            a8(t, h, n);
        }
        t[i + 1] = t[n], t[n] = r, e - h + 1 >= n - i ? (l10(t, s, h, e), l10(t, s, i, n - 1)) : (l10(t, s, i, n - 1), l10(t, s, h, e));
    }
}
function a8(t, s, i) {
    const e = t[s];
    t[s] = t[i], t[i] = e;
}
function o10(t) {
    return t[0];
}
function _7(t) {
    return t[1];
}
class i12 {
    constructor(){
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
    }
    moveTo(t, e) {
        this._ += `M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +e}`;
    }
    closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
    }
    lineTo(t, e) {
        this._ += `L${this._x1 = +t},${this._y1 = +e}`;
    }
    arc(t, i, n) {
        const s = (t = +t) + (n = +n), l = i = +i;
        if (n < 0) throw new Error("negative radius");
        null === this._x1 ? this._ += `M${s},${l}` : (Math.abs(this._x1 - s) > 1e-6 || Math.abs(this._y1 - l) > 1e-6) && (this._ += "L" + s + "," + l), n && (this._ += `A${n},${n},0,1,1,${t - n},${i}A${n},${n},0,1,1,${this._x1 = s},${this._y1 = l}`);
    }
    rect(t, e, i, n) {
        this._ += `M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +e}h${+i}v${+n}h${-i}Z`;
    }
    value() {
        return this._ || null;
    }
}
class n12 {
    constructor(){
        this._ = [];
    }
    moveTo(t, e) {
        this._.push([
            t,
            e
        ]);
    }
    closePath() {
        this._.push(this._[0].slice());
    }
    lineTo(t, e) {
        this._.push([
            t,
            e
        ]);
    }
    value() {
        return this._.length ? this._ : null;
    }
}
class s15 {
    constructor(t, [e, i, n, s] = [
        0,
        0,
        960,
        500
    ]){
        if (!((n = +n) >= (e = +e) && (s = +s) >= (i = +i))) throw new Error("invalid bounds");
        this.delaunay = t, this._circumcenters = new Float64Array(2 * t.points.length), this.vectors = new Float64Array(2 * t.points.length), this.xmax = n, this.xmin = e, this.ymax = s, this.ymin = i, this._init();
    }
    update() {
        return this.delaunay.update(), this._init(), this;
    }
    _init() {
        const { delaunay: { points: t, hull: e, triangles: i }, vectors: n } = this;
        let s, l;
        const h = this.circumcenters = this._circumcenters.subarray(0, i.length / 3 * 2);
        for(let n, r, o = 0, a = 0, c = i.length; o < c; o += 3, a += 2){
            const c = 2 * i[o], u = 2 * i[o + 1], g = 2 * i[o + 2], d = t[c], f = t[c + 1], m = t[u], _ = t[u + 1], x = t[g], y = t[g + 1], p = m - d, v = _ - f, w = x - d, T = y - f, $ = 2 * (p * T - v * w);
            if (Math.abs($) < 1e-9) {
                if (void 0 === s) {
                    s = l = 0;
                    for (const i of e)s += t[2 * i], l += t[2 * i + 1];
                    s /= e.length, l /= e.length;
                }
                const i = 1e9 * Math.sign((s - d) * T - (l - f) * w);
                n = (d + x) / 2 - i * T, r = (f + y) / 2 + i * w;
            } else {
                const t = 1 / $, e = p * p + v * v, i = w * w + T * T;
                n = d + (T * e - v * i) * t, r = f + (p * i - w * e) * t;
            }
            h[a] = n, h[a + 1] = r;
        }
        let r, o, a, c = e[e.length - 1], u = 4 * c, g = t[2 * c], d = t[2 * c + 1];
        n.fill(0);
        for(let i = 0; i < e.length; ++i)c = e[i], r = u, o = g, a = d, u = 4 * c, g = t[2 * c], d = t[2 * c + 1], n[r + 2] = n[u] = a - d, n[r + 3] = n[u + 1] = g - o;
    }
    render(t) {
        const e = null == t ? t = new i12 : void 0, { delaunay: { halfedges: n, inedges: s, hull: l }, circumcenters: h, vectors: r } = this;
        if (l.length <= 1) return null;
        for(let e = 0, i = n.length; e < i; ++e){
            const i = n[e];
            if (i < e) continue;
            const s = 2 * Math.floor(e / 3), l = 2 * Math.floor(i / 3), r = h[s], o = h[s + 1], a = h[l], c = h[l + 1];
            this._renderSegment(r, o, a, c, t);
        }
        let o, a = l[l.length - 1];
        for(let e = 0; e < l.length; ++e){
            o = a, a = l[e];
            const i = 2 * Math.floor(s[a] / 3), n = h[i], c = h[i + 1], u = 4 * o, g = this._project(n, c, r[u + 2], r[u + 3]);
            g && this._renderSegment(n, c, g[0], g[1], t);
        }
        return e && e.value();
    }
    renderBounds(t) {
        const e = null == t ? t = new i12 : void 0;
        return t.rect(this.xmin, this.ymin, this.xmax - this.xmin, this.ymax - this.ymin), e && e.value();
    }
    renderCell(t, e) {
        const n = null == e ? e = new i12 : void 0, s = this._clip(t);
        if (null === s || !s.length) return;
        e.moveTo(s[0], s[1]);
        let l = s.length;
        for(; s[0] === s[l - 2] && s[1] === s[l - 1] && l > 1;)l -= 2;
        for(let t = 2; t < l; t += 2)s[t] === s[t - 2] && s[t + 1] === s[t - 1] || e.lineTo(s[t], s[t + 1]);
        return e.closePath(), n && n.value();
    }
    *cellPolygons() {
        const { delaunay: { points: t } } = this;
        for(let e = 0, i = t.length / 2; e < i; ++e){
            const t = this.cellPolygon(e);
            t && (t.index = e, yield t);
        }
    }
    cellPolygon(t) {
        const e = new n12;
        return this.renderCell(t, e), e.value();
    }
    _renderSegment(t, e, i, n, s) {
        let l;
        const h = this._regioncode(t, e), r = this._regioncode(i, n);
        0 === h && 0 === r ? (s.moveTo(t, e), s.lineTo(i, n)) : (l = this._clipSegment(t, e, i, n, h, r)) && (s.moveTo(l[0], l[1]), s.lineTo(l[2], l[3]));
    }
    contains(t, e, i) {
        return (e = +e) == e && (i = +i) == i && this.delaunay._step(t, e, i) === t;
    }
    *neighbors(t) {
        const e = this._clip(t);
        if (e) for (const i of this.delaunay.neighbors(t)){
            const t = this._clip(i);
            if (t) {
                t: for(let n = 0, s = e.length; n < s; n += 2)for(let l = 0, h = t.length; l < h; l += 2)if (e[n] === t[l] && e[n + 1] === t[l + 1] && e[(n + 2) % s] === t[(l + h - 2) % h] && e[(n + 3) % s] === t[(l + h - 1) % h]) {
                    yield i;
                    break t;
                }
            }
        }
    }
    _cell(t) {
        const { circumcenters: e, delaunay: { inedges: i, halfedges: n, triangles: s } } = this, l = i[t];
        if (-1 === l) return null;
        const h = [];
        let r = l;
        do {
            const i = Math.floor(r / 3);
            if (h.push(e[2 * i], e[2 * i + 1]), r = r % 3 == 2 ? r - 2 : r + 1, s[r] !== t) break;
            r = n[r];
        }while (r !== l && -1 !== r)
        return h;
    }
    _clip(t) {
        if (0 === t && 1 === this.delaunay.hull.length) return [
            this.xmax,
            this.ymin,
            this.xmax,
            this.ymax,
            this.xmin,
            this.ymax,
            this.xmin,
            this.ymin
        ];
        const e = this._cell(t);
        if (null === e) return null;
        const { vectors: i } = this, n = 4 * t;
        return this._simplify(i[n] || i[n + 1] ? this._clipInfinite(t, e, i[n], i[n + 1], i[n + 2], i[n + 3]) : this._clipFinite(t, e));
    }
    _clipFinite(t, e) {
        const i = e.length;
        let n, s, l, h, r = null, o = e[i - 2], a = e[i - 1], c = this._regioncode(o, a), u = 0;
        for(let g = 0; g < i; g += 2)if (n = o, s = a, o = e[g], a = e[g + 1], l = c, c = this._regioncode(o, a), 0 === l && 0 === c) h = u, u = 0, r ? r.push(o, a) : r = [
            o,
            a
        ];
        else {
            let e, i, g, d, f;
            if (0 === l) {
                if (null === (e = this._clipSegment(n, s, o, a, l, c))) continue;
                [i, g, d, f] = e;
            } else {
                if (null === (e = this._clipSegment(o, a, n, s, c, l))) continue;
                [d, f, i, g] = e, h = u, u = this._edgecode(i, g), h && u && this._edge(t, h, u, r, r.length), r ? r.push(i, g) : r = [
                    i,
                    g
                ];
            }
            h = u, u = this._edgecode(d, f), h && u && this._edge(t, h, u, r, r.length), r ? r.push(d, f) : r = [
                d,
                f
            ];
        }
        if (r) h = u, u = this._edgecode(r[0], r[1]), h && u && this._edge(t, h, u, r, r.length);
        else if (this.contains(t, (this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2)) return [
            this.xmax,
            this.ymin,
            this.xmax,
            this.ymax,
            this.xmin,
            this.ymax,
            this.xmin,
            this.ymin
        ];
        return r;
    }
    _clipSegment(t, e, i, n, s, l) {
        const h = s < l;
        for(h && ([t, e, i, n, s, l] = [
            i,
            n,
            t,
            e,
            l,
            s
        ]);;){
            if (0 === s && 0 === l) return h ? [
                i,
                n,
                t,
                e
            ] : [
                t,
                e,
                i,
                n
            ];
            if (s & l) return null;
            let r, o, a = s || l;
            8 & a ? (r = t + (i - t) * (this.ymax - e) / (n - e), o = this.ymax) : 4 & a ? (r = t + (i - t) * (this.ymin - e) / (n - e), o = this.ymin) : 2 & a ? (o = e + (n - e) * (this.xmax - t) / (i - t), r = this.xmax) : (o = e + (n - e) * (this.xmin - t) / (i - t), r = this.xmin), s ? (t = r, e = o, s = this._regioncode(t, e)) : (i = r, n = o, l = this._regioncode(i, n));
        }
    }
    _clipInfinite(t, e, i, n, s, l) {
        let h, r = Array.from(e);
        if ((h = this._project(r[0], r[1], i, n)) && r.unshift(h[0], h[1]), (h = this._project(r[r.length - 2], r[r.length - 1], s, l)) && r.push(h[0], h[1]), r = this._clipFinite(t, r)) for(let e, i = 0, n = r.length, s = this._edgecode(r[n - 2], r[n - 1]); i < n; i += 2)e = s, s = this._edgecode(r[i], r[i + 1]), e && s && (i = this._edge(t, e, s, r, i), n = r.length);
        else this.contains(t, (this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2) && (r = [
            this.xmin,
            this.ymin,
            this.xmax,
            this.ymin,
            this.xmax,
            this.ymax,
            this.xmin,
            this.ymax
        ]);
        return r;
    }
    _edge(t, e, i, n, s) {
        for(; e !== i;){
            let i, l;
            switch(e){
                case 5:
                    e = 4;
                    continue;
                case 4:
                    e = 6, i = this.xmax, l = this.ymin;
                    break;
                case 6:
                    e = 2;
                    continue;
                case 2:
                    e = 10, i = this.xmax, l = this.ymax;
                    break;
                case 10:
                    e = 8;
                    continue;
                case 8:
                    e = 9, i = this.xmin, l = this.ymax;
                    break;
                case 9:
                    e = 1;
                    continue;
                case 1:
                    e = 5, i = this.xmin, l = this.ymin;
            }
            n[s] === i && n[s + 1] === l || !this.contains(t, i, l) || (n.splice(s, 0, i, l), s += 2);
        }
        return s;
    }
    _project(t, e, i, n) {
        let s, l, h, r = 1 / 0;
        if (n < 0) {
            if (e <= this.ymin) return null;
            (s = (this.ymin - e) / n) < r && (h = this.ymin, l = t + (r = s) * i);
        } else if (n > 0) {
            if (e >= this.ymax) return null;
            (s = (this.ymax - e) / n) < r && (h = this.ymax, l = t + (r = s) * i);
        }
        if (i > 0) {
            if (t >= this.xmax) return null;
            (s = (this.xmax - t) / i) < r && (l = this.xmax, h = e + (r = s) * n);
        } else if (i < 0) {
            if (t <= this.xmin) return null;
            (s = (this.xmin - t) / i) < r && (l = this.xmin, h = e + (r = s) * n);
        }
        return [
            l,
            h
        ];
    }
    _edgecode(t, e) {
        return (t === this.xmin ? 1 : t === this.xmax ? 2 : 0) | (e === this.ymin ? 4 : e === this.ymax ? 8 : 0);
    }
    _regioncode(t, e) {
        return (t < this.xmin ? 1 : t > this.xmax ? 2 : 0) | (e < this.ymin ? 4 : e > this.ymax ? 8 : 0);
    }
    _simplify(t) {
        if (t && t.length > 4) {
            for(let e = 0; e < t.length; e += 2){
                const i = (e + 2) % t.length, n = (e + 4) % t.length;
                (t[e] === t[i] && t[i] === t[n] || t[e + 1] === t[i + 1] && t[i + 1] === t[n + 1]) && (t.splice(i, 2), e -= 2);
            }
            t.length || (t = null);
        }
        return t;
    }
}
const l11 = 2 * Math.PI, h14 = Math.pow;
function r12(t) {
    return t[0];
}
function o11(t) {
    return t[1];
}
function a9(t, e, i) {
    return [
        t + Math.sin(t + e) * i,
        e + Math.cos(t - e) * i
    ];
}
class c13 {
    static from(t, e = r12, i = o11, n) {
        return new c13("length" in t ? function(t, e, i, n) {
            const s = t.length, l = new Float64Array(2 * s);
            for(let h = 0; h < s; ++h){
                const s = t[h];
                l[2 * h] = e.call(n, s, h, t), l[2 * h + 1] = i.call(n, s, h, t);
            }
            return l;
        }(t, e, i, n) : Float64Array.from(function*(t, e, i, n) {
            let s = 0;
            for (const l of t)yield e.call(n, l, s, t), yield i.call(n, l, s, t), ++s;
        }(t, e, i, n)));
    }
    constructor(e){
        this._delaunator = new e10(e), this.inedges = new Int32Array(e.length / 2), this._hullIndex = new Int32Array(e.length / 2), this.points = this._delaunator.coords, this._init();
    }
    update() {
        return this._delaunator.update(), this._init(), this;
    }
    _init() {
        const e = this._delaunator, i = this.points;
        if (e.hull && e.hull.length > 2 && function(t) {
            const { triangles: e, coords: i } = t;
            for(let t = 0; t < e.length; t += 3){
                const n = 2 * e[t], s = 2 * e[t + 1], l = 2 * e[t + 2];
                if ((i[l] - i[n]) * (i[s + 1] - i[n + 1]) - (i[s] - i[n]) * (i[l + 1] - i[n + 1]) > 1e-10) return !1;
            }
            return !0;
        }(e)) {
            this.collinear = Int32Array.from({
                length: i.length / 2
            }, (t, e)=>e).sort((t, e)=>i[2 * t] - i[2 * e] || i[2 * t + 1] - i[2 * e + 1]);
            const e = this.collinear[0], n = this.collinear[this.collinear.length - 1], s = [
                i[2 * e],
                i[2 * e + 1],
                i[2 * n],
                i[2 * n + 1]
            ], l = 1e-8 * Math.hypot(s[3] - s[1], s[2] - s[0]);
            for(let t = 0, e = i.length / 2; t < e; ++t){
                const e = a9(i[2 * t], i[2 * t + 1], l);
                i[2 * t] = e[0], i[2 * t + 1] = e[1];
            }
            this._delaunator = new e10(i);
        } else delete this.collinear;
        const n = this.halfedges = this._delaunator.halfedges, s = this.hull = this._delaunator.hull, l = this.triangles = this._delaunator.triangles, h = this.inedges.fill(-1), r = this._hullIndex.fill(-1);
        for(let t = 0, e = n.length; t < e; ++t){
            const e = l[t % 3 == 2 ? t - 2 : t + 1];
            -1 !== n[t] && -1 !== h[e] || (h[e] = t);
        }
        for(let t = 0, e = s.length; t < e; ++t)r[s[t]] = t;
        s.length <= 2 && s.length > 0 && (this.triangles = new Int32Array(3).fill(-1), this.halfedges = new Int32Array(3).fill(-1), this.triangles[0] = s[0], h[s[0]] = 1, 2 === s.length && (h[s[1]] = 0, this.triangles[1] = s[1], this.triangles[2] = s[1]));
    }
    voronoi(t) {
        return new s15(this, t);
    }
    *neighbors(t) {
        const { inedges: e, hull: i, _hullIndex: n, halfedges: s, triangles: l, collinear: h } = this;
        if (h) {
            const e = h.indexOf(t);
            return e > 0 && (yield h[e - 1]), void (e < h.length - 1 && (yield h[e + 1]));
        }
        const r = e[t];
        if (-1 === r) return;
        let o = r, a = -1;
        do {
            if (yield a = l[o], o = o % 3 == 2 ? o - 2 : o + 1, l[o] !== t) return;
            if (o = s[o], -1 === o) {
                const e = i[(n[t] + 1) % i.length];
                return void (e !== a && (yield e));
            }
        }while (o !== r)
    }
    find(t, e, i = 0) {
        if ((t = +t) != t || (e = +e) != e) return -1;
        const n = i;
        let s;
        for(; (s = this._step(i, t, e)) >= 0 && s !== i && s !== n;)i = s;
        return s;
    }
    _step(t, e, i) {
        const { inedges: n, hull: s, _hullIndex: l, halfedges: r, triangles: o, points: a } = this;
        if (-1 === n[t] || !a.length) return (t + 1) % (a.length >> 1);
        let c = t, u = h14(e - a[2 * t], 2) + h14(i - a[2 * t + 1], 2);
        const g = n[t];
        let d = g;
        do {
            let n = o[d];
            const g = h14(e - a[2 * n], 2) + h14(i - a[2 * n + 1], 2);
            if (g < u && (u = g, c = n), d = d % 3 == 2 ? d - 2 : d + 1, o[d] !== t) break;
            if (d = r[d], -1 === d) {
                if (d = s[(l[t] + 1) % s.length], d !== n && h14(e - a[2 * d], 2) + h14(i - a[2 * d + 1], 2) < u) return d;
                break;
            }
        }while (d !== g)
        return c;
    }
    render(t) {
        const e = null == t ? t = new i12 : void 0, { points: n, halfedges: s, triangles: l } = this;
        for(let e = 0, i = s.length; e < i; ++e){
            const i = s[e];
            if (i < e) continue;
            const h = 2 * l[e], r = 2 * l[i];
            t.moveTo(n[h], n[h + 1]), t.lineTo(n[r], n[r + 1]);
        }
        return this.renderHull(t), e && e.value();
    }
    renderPoints(t, e) {
        void 0 !== e || t && "function" == typeof t.moveTo || (e = t, t = null), e = null == e ? 2 : +e;
        const n = null == t ? t = new i12 : void 0, { points: s } = this;
        for(let i = 0, n = s.length; i < n; i += 2){
            const n = s[i], h = s[i + 1];
            t.moveTo(n + e, h), t.arc(n, h, e, 0, l11);
        }
        return n && n.value();
    }
    renderHull(t) {
        const e = null == t ? t = new i12 : void 0, { hull: n, points: s } = this, l = 2 * n[0], h = n.length;
        t.moveTo(s[l], s[l + 1]);
        for(let e = 1; e < h; ++e){
            const i = 2 * n[e];
            t.lineTo(s[i], s[i + 1]);
        }
        return t.closePath(), e && e.value();
    }
    hullPolygon() {
        const t = new n12;
        return this.renderHull(t), t.value();
    }
    renderTriangle(t, e) {
        const n = null == e ? e = new i12 : void 0, { points: s, triangles: l } = this, h = 2 * l[t *= 3], r = 2 * l[t + 1], o = 2 * l[t + 2];
        return e.moveTo(s[h], s[h + 1]), e.lineTo(s[r], s[r + 1]), e.lineTo(s[o], s[o + 1]), e.closePath(), n && n.value();
    }
    *trianglePolygons() {
        const { triangles: t } = this;
        for(let e = 0, i = t.length / 3; e < i; ++e)yield this.trianglePolygon(e);
    }
    trianglePolygon(t) {
        const e = new n12;
        return this.renderTriangle(t, e), e.value();
    }
}
var r13 = {}, n13 = {};
function t10(r) {
    return new Function("d", "return {" + r.map(function(r, n) {
        return JSON.stringify(r) + ": d[" + n + '] || ""';
    }).join(",") + "}");
}
function e11(r) {
    var n = Object.create(null), t = [];
    return r.forEach(function(r) {
        for(var e in r)e in n || t.push(n[e] = e);
    }), t;
}
function o12(r, n) {
    var t = r + "", e = t.length;
    return e < n ? new Array(n - e + 1).join(0) + t : t;
}
function a10(r) {
    var n, t = r.getUTCHours(), e = r.getUTCMinutes(), a = r.getUTCSeconds(), u = r.getUTCMilliseconds();
    return isNaN(r) ? "Invalid Date" : ((n = r.getUTCFullYear()) < 0 ? "-" + o12(-n, 6) : n > 9999 ? "+" + o12(n, 6) : o12(n, 4)) + "-" + o12(r.getUTCMonth() + 1, 2) + "-" + o12(r.getUTCDate(), 2) + (u ? "T" + o12(t, 2) + ":" + o12(e, 2) + ":" + o12(a, 2) + "." + o12(u, 3) + "Z" : a ? "T" + o12(t, 2) + ":" + o12(e, 2) + ":" + o12(a, 2) + "Z" : e || t ? "T" + o12(t, 2) + ":" + o12(e, 2) + "Z" : "");
}
function u11(o) {
    var u = new RegExp('["' + o + "\n\r]"), i = o.charCodeAt(0);
    function f(t, e) {
        var o, a = [], u = t.length, f = 0, c = 0, s = u <= 0, l = !1;
        function d() {
            if (s) return n13;
            if (l) return l = !1, r13;
            var e, o, a = f;
            if (34 === t.charCodeAt(a)) {
                for(; f++ < u && 34 !== t.charCodeAt(f) || 34 === t.charCodeAt(++f););
                return (e = f) >= u ? s = !0 : 10 === (o = t.charCodeAt(f++)) ? l = !0 : 13 === o && (l = !0, 10 === t.charCodeAt(f) && ++f), t.slice(a + 1, e - 1).replace(/""/g, '"');
            }
            for(; f < u;){
                if (10 === (o = t.charCodeAt(e = f++))) l = !0;
                else if (13 === o) l = !0, 10 === t.charCodeAt(f) && ++f;
                else if (o !== i) continue;
                return t.slice(a, e);
            }
            return s = !0, t.slice(a, u);
        }
        for(10 === t.charCodeAt(u - 1) && --u, 13 === t.charCodeAt(u - 1) && --u; (o = d()) !== n13;){
            for(var m = []; o !== r13 && o !== n13;)m.push(o), o = d();
            e && null == (m = e(m, c++)) || a.push(m);
        }
        return a;
    }
    function c(r, n) {
        return r.map(function(r) {
            return n.map(function(n) {
                return l(r[n]);
            }).join(o);
        });
    }
    function s(r) {
        return r.map(l).join(o);
    }
    function l(r) {
        return null == r ? "" : r instanceof Date ? a10(r) : u.test(r += "") ? '"' + r.replace(/"/g, '""') + '"' : r;
    }
    return {
        parse: function(r, n) {
            var e, o, a = f(r, function(r, a) {
                if (e) return e(r, a - 1);
                o = r, e = n ? function(r, n) {
                    var e = t10(r);
                    return function(t, o) {
                        return n(e(t), o, r);
                    };
                }(r, n) : t10(r);
            });
            return a.columns = o || [], a;
        },
        parseRows: f,
        format: function(r, n) {
            return null == n && (n = e11(r)), [
                n.map(l).join(o)
            ].concat(c(r, n)).join("\n");
        },
        formatBody: function(r, n) {
            return null == n && (n = e11(r)), c(r, n).join("\n");
        },
        formatRows: function(r) {
            return r.map(s).join("\n");
        },
        formatRow: s,
        formatValue: l
    };
}
var i13 = u11(","), f12 = i13.parse, c14 = i13.parseRows, s16 = i13.format, l12 = i13.formatBody, d11 = i13.formatRows, m12 = i13.formatRow, p12 = i13.formatValue, h15 = u11("\t"), C8 = h15.parse, g12 = h15.parseRows, v14 = h15.format, w13 = h15.formatBody, T10 = h15.formatRows, A12 = h15.formatRow, R11 = h15.formatValue;
new Date("2019-01-01T00:00").getHours() || new Date("2019-07-01T00:00").getHours();
function i14(t) {
    if (!t.ok) throw new Error(t.status + " " + t.statusText);
    return t.text();
}
function s17(t, n) {
    return fetch(t, n).then(i14);
}
function a11(t) {
    return function(n, r, e) {
        return 2 === arguments.length && "function" == typeof r && (e = r, r = void 0), s17(n, r).then(function(n) {
            return t(n, e);
        });
    };
}
a11(f12), a11(C8);
function x11(t) {
    return (n, r)=>s17(n, r).then((n)=>(new DOMParser).parseFromString(n, t));
}
x11("application/xml"), x11("text/html"), x11("image/svg+xml");
function t11(t, i, r, n) {
    if (isNaN(i) || isNaN(r)) return t;
    var e, h, s, o, a, u, l, _, f, x = t._root, c = {
        data: n
    }, y = t._x0, v = t._y0, d = t._x1, p = t._y1;
    if (!x) return t._root = c, t;
    for(; x.length;)if ((u = i >= (h = (y + d) / 2)) ? y = h : d = h, (l = r >= (s = (v + p) / 2)) ? v = s : p = s, e = x, !(x = x[_ = l << 1 | u])) return e[_] = c, t;
    if (o = +t._x.call(null, x.data), a = +t._y.call(null, x.data), i === o && r === a) return c.next = x, e ? e[_] = c : t._root = c, t;
    do {
        e = e ? e[_] = new Array(4) : t._root = new Array(4), (u = i >= (h = (y + d) / 2)) ? y = h : d = h, (l = r >= (s = (v + p) / 2)) ? v = s : p = s;
    }while ((_ = l << 1 | u) == (f = (a >= s) << 1 | o >= h))
    return e[f] = x, e[_] = c, t;
}
function i15(t, i, r, n, e) {
    this.node = t, this.x0 = i, this.y0 = r, this.x1 = n, this.y1 = e;
}
function r14(t) {
    return t[0];
}
function n14(t) {
    return t[1];
}
function e12(t, i, e) {
    var s = new h16(null == i ? r14 : i, null == e ? n14 : e, NaN, NaN, NaN, NaN);
    return null == t ? s : s.addAll(t);
}
function h16(t, i, r, n, e, h) {
    this._x = t, this._y = i, this._x0 = r, this._y0 = n, this._x1 = e, this._y1 = h, this._root = void 0;
}
function s18(t) {
    for(var i = {
        data: t.data
    }, r = i; t = t.next;)r = r.next = {
        data: t.data
    };
    return i;
}
var o13 = e12.prototype = h16.prototype;
o13.copy = function() {
    var t, i, r = new h16(this._x, this._y, this._x0, this._y0, this._x1, this._y1), n = this._root;
    if (!n) return r;
    if (!n.length) return r._root = s18(n), r;
    for(t = [
        {
            source: n,
            target: r._root = new Array(4)
        }
    ]; n = t.pop();)for(var e = 0; e < 4; ++e)(i = n.source[e]) && (i.length ? t.push({
        source: i,
        target: n.target[e] = new Array(4)
    }) : n.target[e] = s18(i));
    return r;
}, o13.add = function(i) {
    const r = +this._x.call(null, i), n = +this._y.call(null, i);
    return t11(this.cover(r, n), r, n, i);
}, o13.addAll = function(i) {
    var r, n, e, h, s = i.length, o = new Array(s), a = new Array(s), u = 1 / 0, l = 1 / 0, _ = -1 / 0, f = -1 / 0;
    for(n = 0; n < s; ++n)isNaN(e = +this._x.call(null, r = i[n])) || isNaN(h = +this._y.call(null, r)) || (o[n] = e, a[n] = h, e < u && (u = e), e > _ && (_ = e), h < l && (l = h), h > f && (f = h));
    if (u > _ || l > f) return this;
    for(this.cover(u, l).cover(_, f), n = 0; n < s; ++n)t11(this, o[n], a[n], i[n]);
    return this;
}, o13.cover = function(t, i) {
    if (isNaN(t = +t) || isNaN(i = +i)) return this;
    var r = this._x0, n = this._y0, e = this._x1, h = this._y1;
    if (isNaN(r)) e = (r = Math.floor(t)) + 1, h = (n = Math.floor(i)) + 1;
    else {
        for(var s, o, a = e - r || 1, u = this._root; r > t || t >= e || n > i || i >= h;)switch(o = (i < n) << 1 | t < r, (s = new Array(4))[o] = u, u = s, a *= 2, o){
            case 0:
                e = r + a, h = n + a;
                break;
            case 1:
                r = e - a, h = n + a;
                break;
            case 2:
                e = r + a, n = h - a;
                break;
            case 3:
                r = e - a, n = h - a;
        }
        this._root && this._root.length && (this._root = u);
    }
    return this._x0 = r, this._y0 = n, this._x1 = e, this._y1 = h, this;
}, o13.data = function() {
    var t = [];
    return this.visit(function(i) {
        if (!i.length) do {
            t.push(i.data);
        }while (i = i.next)
    }), t;
}, o13.extent = function(t) {
    return arguments.length ? this.cover(+t[0][0], +t[0][1]).cover(+t[1][0], +t[1][1]) : isNaN(this._x0) ? void 0 : [
        [
            this._x0,
            this._y0
        ],
        [
            this._x1,
            this._y1
        ]
    ];
}, o13.find = function(t, r, n) {
    var e, h, s, o, a, u, l, _ = this._x0, f = this._y0, x = this._x1, c = this._y1, y = [], v = this._root;
    for(v && y.push(new i15(v, _, f, x, c)), null == n ? n = 1 / 0 : (_ = t - n, f = r - n, x = t + n, c = r + n, n *= n); u = y.pop();)if (!(!(v = u.node) || (h = u.x0) > x || (s = u.y0) > c || (o = u.x1) < _ || (a = u.y1) < f)) if (v.length) {
        var d = (h + o) / 2, p = (s + a) / 2;
        y.push(new i15(v[3], d, p, o, a), new i15(v[2], h, p, d, a), new i15(v[1], d, s, o, p), new i15(v[0], h, s, d, p)), (l = (r >= p) << 1 | t >= d) && (u = y[y.length - 1], y[y.length - 1] = y[y.length - 1 - l], y[y.length - 1 - l] = u);
    } else {
        var w = t - +this._x.call(null, v.data), N = r - +this._y.call(null, v.data), g = w * w + N * N;
        if (g < n) {
            var A = Math.sqrt(n = g);
            _ = t - A, f = r - A, x = t + A, c = r + A, e = v.data;
        }
    }
    return e;
}, o13.remove = function(t) {
    if (isNaN(h = +this._x.call(null, t)) || isNaN(s = +this._y.call(null, t))) return this;
    var i, r, n, e, h, s, o, a, u, l, _, f, x = this._root, c = this._x0, y = this._y0, v = this._x1, d = this._y1;
    if (!x) return this;
    if (x.length) for(;;){
        if ((u = h >= (o = (c + v) / 2)) ? c = o : v = o, (l = s >= (a = (y + d) / 2)) ? y = a : d = a, i = x, !(x = x[_ = l << 1 | u])) return this;
        if (!x.length) break;
        (i[_ + 1 & 3] || i[_ + 2 & 3] || i[_ + 3 & 3]) && (r = i, f = _);
    }
    for(; x.data !== t;)if (n = x, !(x = x.next)) return this;
    return (e = x.next) && delete x.next, n ? (e ? n.next = e : delete n.next, this) : i ? (e ? i[_] = e : delete i[_], (x = i[0] || i[1] || i[2] || i[3]) && x === (i[3] || i[2] || i[1] || i[0]) && !x.length && (r ? r[f] = x : this._root = x), this) : (this._root = e, this);
}, o13.removeAll = function(t) {
    for(var i = 0, r = t.length; i < r; ++i)this.remove(t[i]);
    return this;
}, o13.root = function() {
    return this._root;
}, o13.size = function() {
    var t = 0;
    return this.visit(function(i) {
        if (!i.length) do {
            ++t;
        }while (i = i.next)
    }), t;
}, o13.visit = function(t) {
    var r, n, e, h, s, o, a = [], u = this._root;
    for(u && a.push(new i15(u, this._x0, this._y0, this._x1, this._y1)); r = a.pop();)if (!t(u = r.node, e = r.x0, h = r.y0, s = r.x1, o = r.y1) && u.length) {
        var l = (e + s) / 2, _ = (h + o) / 2;
        (n = u[3]) && a.push(new i15(n, l, _, s, o)), (n = u[2]) && a.push(new i15(n, e, _, l, o)), (n = u[1]) && a.push(new i15(n, l, h, s, _)), (n = u[0]) && a.push(new i15(n, e, h, l, _));
    }
    return this;
}, o13.visitAfter = function(t) {
    var r, n = [], e = [];
    for(this._root && n.push(new i15(this._root, this._x0, this._y0, this._x1, this._y1)); r = n.pop();){
        var h = r.node;
        if (h.length) {
            var s, o = r.x0, a = r.y0, u = r.x1, l = r.y1, _ = (o + u) / 2, f = (a + l) / 2;
            (s = h[0]) && n.push(new i15(s, o, a, _, f)), (s = h[1]) && n.push(new i15(s, _, a, u, f)), (s = h[2]) && n.push(new i15(s, o, f, _, l)), (s = h[3]) && n.push(new i15(s, _, f, u, l));
        }
        e.push(r);
    }
    for(; r = e.pop();)t(r.node, r.x0, r.y0, r.x1, r.y1);
    return this;
}, o13.x = function(t) {
    return arguments.length ? (this._x = t, this) : this._x;
}, o13.y = function(t) {
    return arguments.length ? (this._y = t, this) : this._y;
};
function t12(t, i) {
    if ((n = (t = i ? t.toExponential(i - 1) : t.toExponential()).indexOf("e")) < 0) return null;
    var n, r = t.slice(0, n);
    return [
        r.length > 1 ? r[0] + r.slice(2) : r,
        +t.slice(n + 1)
    ];
}
function i16(i) {
    return (i = t12(Math.abs(i))) ? i[1] : NaN;
}
var n15, r15 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function e13(t) {
    if (!(i = r15.exec(t))) throw new Error("invalid format: " + t);
    var i;
    return new o14({
        fill: i[1],
        align: i[2],
        sign: i[3],
        symbol: i[4],
        zero: i[5],
        width: i[6],
        comma: i[7],
        precision: i[8] && i[8].slice(1),
        trim: i[9],
        type: i[10]
    });
}
function o14(t) {
    this.fill = void 0 === t.fill ? " " : t.fill + "", this.align = void 0 === t.align ? ">" : t.align + "", this.sign = void 0 === t.sign ? "-" : t.sign + "", this.symbol = void 0 === t.symbol ? "" : t.symbol + "", this.zero = !!t.zero, this.width = void 0 === t.width ? void 0 : +t.width, this.comma = !!t.comma, this.precision = void 0 === t.precision ? void 0 : +t.precision, this.trim = !!t.trim, this.type = void 0 === t.type ? "" : t.type + "";
}
function a12(i, n) {
    var r = t12(i, n);
    if (!r) return i + "";
    var e = r[0], o = r[1];
    return o < 0 ? "0." + new Array(-o).join("0") + e : e.length > o + 1 ? e.slice(0, o + 1) + "." + e.slice(o + 1) : e + new Array(o - e.length + 2).join("0");
}
e13.prototype = o14.prototype, o14.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type;
};
var s19 = {
    "%": (t, i)=>(100 * t).toFixed(i),
    b: (t)=>Math.round(t).toString(2),
    c: (t)=>t + "",
    d: function(t) {
        return Math.abs(t = Math.round(t)) >= 1e21 ? t.toLocaleString("en").replace(/,/g, "") : t.toString(10);
    },
    e: (t, i)=>t.toExponential(i),
    f: (t, i)=>t.toFixed(i),
    g: (t, i)=>t.toPrecision(i),
    o: (t)=>Math.round(t).toString(8),
    p: (t, i)=>a12(100 * t, i),
    r: a12,
    s: function(i, r) {
        var e = t12(i, r);
        if (!e) return i + "";
        var o = e[0], a = e[1], s = a - (n15 = 3 * Math.max(-8, Math.min(8, Math.floor(a / 3)))) + 1, h = o.length;
        return s === h ? o : s > h ? o + new Array(s - h + 1).join("0") : s > 0 ? o.slice(0, s) + "." + o.slice(s) : "0." + new Array(1 - s).join("0") + t12(i, Math.max(0, r + s - 1))[0];
    },
    X: (t)=>Math.round(t).toString(16).toUpperCase(),
    x: (t)=>Math.round(t).toString(16)
};
function h17(t) {
    return t;
}
var c15, l13, u12, f13 = Array.prototype.map, m13 = [
    "y",
    "z",
    "a",
    "f",
    "p",
    "n",
    "µ",
    "m",
    "",
    "k",
    "M",
    "G",
    "T",
    "P",
    "E",
    "Z",
    "Y"
];
function d12(t) {
    var r, o, a = void 0 === t.grouping || void 0 === t.thousands ? h17 : (r = f13.call(t.grouping, Number), o = t.thousands + "", function(t, i) {
        for(var n = t.length, e = [], a = 0, s = r[0], h = 0; n > 0 && s > 0 && (h + s + 1 > i && (s = Math.max(1, i - h)), e.push(t.substring(n -= s, n + s)), !((h += s + 1) > i));)s = r[a = (a + 1) % r.length];
        return e.reverse().join(o);
    }), c = void 0 === t.currency ? "" : t.currency[0] + "", l = void 0 === t.currency ? "" : t.currency[1] + "", u = void 0 === t.decimal ? "." : t.decimal + "", d = void 0 === t.numerals ? h17 : function(t) {
        return function(i) {
            return i.replace(/[0-9]/g, function(i) {
                return t[+i];
            });
        };
    }(f13.call(t.numerals, String)), g = void 0 === t.percent ? "%" : t.percent + "", p = void 0 === t.minus ? "−" : t.minus + "", v = void 0 === t.nan ? "NaN" : t.nan + "";
    function M(t) {
        var i = (t = e13(t)).fill, r = t.align, o = t.sign, h = t.symbol, f = t.zero, M = t.width, y = t.comma, x = t.precision, b = t.trim, w = t.type;
        "n" === w ? (y = !0, w = "g") : s19[w] || (void 0 === x && (x = 12), b = !0, w = "g"), (f || "0" === i && "=" === r) && (f = !0, i = "0", r = "=");
        var S = "$" === h ? c : "#" === h && /[boxX]/.test(w) ? "0" + w.toLowerCase() : "", k = "$" === h ? l : /[%p]/.test(w) ? g : "", z = s19[w], A = /[defgprs%]/.test(w);
        function N(t) {
            var e, s, h, c = S, l = k;
            if ("c" === w) l = z(t) + l, t = "";
            else {
                var g = (t = +t) < 0 || 1 / t < 0;
                if (t = isNaN(t) ? v : z(Math.abs(t), x), b && (t = function(t) {
                    t: for(var i, n = t.length, r = 1, e = -1; r < n; ++r)switch(t[r]){
                        case ".":
                            e = i = r;
                            break;
                        case "0":
                            0 === e && (e = r), i = r;
                            break;
                        default:
                            if (!+t[r]) break t;
                            e > 0 && (e = 0);
                    }
                    return e > 0 ? t.slice(0, e) + t.slice(i + 1) : t;
                }(t)), g && 0 == +t && "+" !== o && (g = !1), c = (g ? "(" === o ? o : p : "-" === o || "(" === o ? "" : o) + c, l = ("s" === w ? m13[8 + n15 / 3] : "") + l + (g && "(" === o ? ")" : ""), A) {
                    for(e = -1, s = t.length; ++e < s;)if (48 > (h = t.charCodeAt(e)) || h > 57) {
                        l = (46 === h ? u + t.slice(e + 1) : t.slice(e)) + l, t = t.slice(0, e);
                        break;
                    }
                }
            }
            y && !f && (t = a(t, 1 / 0));
            var N = c.length + t.length + l.length, j = N < M ? new Array(M - N + 1).join(i) : "";
            switch(y && f && (t = a(j + t, j.length ? M - l.length : 1 / 0), j = ""), r){
                case "<":
                    t = c + t + l + j;
                    break;
                case "=":
                    t = c + j + t + l;
                    break;
                case "^":
                    t = j.slice(0, N = j.length >> 1) + c + t + l + j.slice(N);
                    break;
                default:
                    t = j + c + t + l;
            }
            return d(t);
        }
        return x = void 0 === x ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, x)) : Math.max(0, Math.min(20, x)), N.toString = function() {
            return t + "";
        }, N;
    }
    return {
        format: M,
        formatPrefix: function(t, n) {
            var r = M(((t = e13(t)).type = "f", t)), o = 3 * Math.max(-8, Math.min(8, Math.floor(i16(n) / 3))), a = Math.pow(10, -o), s = m13[8 + o / 3];
            return function(t) {
                return r(a * t) + s;
            };
        }
    };
}
function g13(t) {
    return c15 = d12(t), l13 = c15.format, u12 = c15.formatPrefix, c15;
}
g13({
    thousands: ",",
    grouping: [
        3
    ],
    currency: [
        "$",
        ""
    ]
});
var i17 = 1e-6, e14 = 1e-12, o15 = Math.PI, u13 = o15 / 2, a13 = o15 / 4, c16 = 2 * o15, l14 = 180 / o15, f14 = o15 / 180, s20 = Math.abs, p13 = Math.atan, h18 = Math.atan2, g14 = Math.cos, v15 = Math.ceil, d13 = Math.exp, E10 = Math.hypot, y15 = Math.log, S9 = Math.pow, m14 = Math.sin, M13 = Math.sign || function(n) {
    return n > 0 ? 1 : n < 0 ? -1 : 0;
}, w14 = Math.sqrt, x12 = Math.tan;
function _8(n) {
    return n > 1 ? 0 : n < -1 ? o15 : Math.acos(n);
}
function N11(n) {
    return n > 1 ? u13 : n < -1 ? -u13 : Math.asin(n);
}
function C9() {}
function P11(n, t) {
    n && $15.hasOwnProperty(n.type) && $15[n.type](n, t);
}
var A13 = {
    Feature: function(n, t) {
        P11(n.geometry, t);
    },
    FeatureCollection: function(n, t) {
        for(var r = n.features, i = -1, e = r.length; ++i < e;)P11(r[i].geometry, t);
    }
}, $15 = {
    Sphere: function(n, t) {
        t.sphere();
    },
    Point: function(n, t) {
        n = n.coordinates, t.point(n[0], n[1], n[2]);
    },
    MultiPoint: function(n, t) {
        for(var r = n.coordinates, i = -1, e = r.length; ++i < e;)n = r[i], t.point(n[0], n[1], n[2]);
    },
    LineString: function(n, t) {
        q13(n.coordinates, t, 0);
    },
    MultiLineString: function(n, t) {
        for(var r = n.coordinates, i = -1, e = r.length; ++i < e;)q13(r[i], t, 0);
    },
    Polygon: function(n, t) {
        z11(n.coordinates, t);
    },
    MultiPolygon: function(n, t) {
        for(var r = n.coordinates, i = -1, e = r.length; ++i < e;)z11(r[i], t);
    },
    GeometryCollection: function(n, t) {
        for(var r = n.geometries, i = -1, e = r.length; ++i < e;)P11(r[i], t);
    }
};
function q13(n, t, r) {
    var i, e = -1, o = n.length - r;
    for(t.lineStart(); ++e < o;)i = n[e], t.point(i[0], i[1], i[2]);
    t.lineEnd();
}
function z11(n, t) {
    var r = -1, i = n.length;
    for(t.polygonStart(); ++r < i;)q13(n[r], t, 1);
    t.polygonEnd();
}
function j11(n, t) {
    n && A13.hasOwnProperty(n.type) ? A13[n.type](n, t) : P11(n, t);
}
var L12, b14, G12, O10, T11, k9, F12, H12, I10, W9, X11, Y11, B9, D12, U8, Z11, J11 = new F6, K12 = new F6, Q9 = {
    point: C9,
    lineStart: C9,
    lineEnd: C9,
    polygonStart: function() {
        J11 = new F6, Q9.lineStart = V10, Q9.lineEnd = nn;
    },
    polygonEnd: function() {
        var n = +J11;
        K12.add(n < 0 ? c16 + n : n), this.lineStart = this.lineEnd = this.point = C9;
    },
    sphere: function() {
        K12.add(c16);
    }
};
function V10() {
    Q9.point = tn;
}
function nn() {
    rn(L12, b14);
}
function tn(n, t) {
    Q9.point = rn, L12 = n, b14 = t, G12 = n *= f14, O10 = g14(t = (t *= f14) / 2 + a13), T11 = m14(t);
}
function rn(n, t) {
    var r = (n *= f14) - G12, i = r >= 0 ? 1 : -1, e = i * r, o = g14(t = (t *= f14) / 2 + a13), u = m14(t), c = T11 * u, l = O10 * o + c * g14(e), s = c * i * m14(e);
    J11.add(h18(s, l)), G12 = n, O10 = o, T11 = u;
}
function on(n) {
    return [
        h18(n[1], n[0]),
        N11(n[2])
    ];
}
function un1(n) {
    var t = n[0], r = n[1], i = g14(r);
    return [
        i * g14(t),
        i * m14(t),
        m14(r)
    ];
}
function an(n, t) {
    return n[0] * t[0] + n[1] * t[1] + n[2] * t[2];
}
function cn(n, t) {
    return [
        n[1] * t[2] - n[2] * t[1],
        n[2] * t[0] - n[0] * t[2],
        n[0] * t[1] - n[1] * t[0]
    ];
}
function ln(n, t) {
    n[0] += t[0], n[1] += t[1], n[2] += t[2];
}
function fn(n, t) {
    return [
        n[0] * t,
        n[1] * t,
        n[2] * t
    ];
}
function sn(n) {
    var t = w14(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
    n[0] /= t, n[1] /= t, n[2] /= t;
}
var pn, hn, gn, vn, dn, En, yn, Sn, mn, Mn, wn, xn, _n, Nn, Rn, Cn, Pn = {
    point: An,
    lineStart: qn,
    lineEnd: zn,
    polygonStart: function() {
        Pn.point = jn, Pn.lineStart = Ln, Pn.lineEnd = bn, D12 = new F6, Q9.polygonStart();
    },
    polygonEnd: function() {
        Q9.polygonEnd(), Pn.point = An, Pn.lineStart = qn, Pn.lineEnd = zn, J11 < 0 ? (k9 = -(H12 = 180), F12 = -(I10 = 90)) : D12 > i17 ? I10 = 90 : D12 < -i17 && (F12 = -90), Z11[0] = k9, Z11[1] = H12;
    },
    sphere: function() {
        k9 = -(H12 = 180), F12 = -(I10 = 90);
    }
};
function An(n, t) {
    U8.push(Z11 = [
        k9 = n,
        H12 = n
    ]), t < F12 && (F12 = t), t > I10 && (I10 = t);
}
function $n(n, t) {
    var r = un1([
        n * f14,
        t * f14
    ]);
    if (B9) {
        var i = cn(B9, r), e = cn([
            i[1],
            -i[0],
            0
        ], i);
        sn(e), e = on(e);
        var o, u = n - W9, a = u > 0 ? 1 : -1, c = e[0] * l14 * a, p = s20(u) > 180;
        p ^ (a * W9 < c && c < a * n) ? (o = e[1] * l14) > I10 && (I10 = o) : p ^ (a * W9 < (c = (c + 360) % 360 - 180) && c < a * n) ? (o = -e[1] * l14) < F12 && (F12 = o) : (t < F12 && (F12 = t), t > I10 && (I10 = t)), p ? n < W9 ? Gn(k9, n) > Gn(k9, H12) && (H12 = n) : Gn(n, H12) > Gn(k9, H12) && (k9 = n) : H12 >= k9 ? (n < k9 && (k9 = n), n > H12 && (H12 = n)) : n > W9 ? Gn(k9, n) > Gn(k9, H12) && (H12 = n) : Gn(n, H12) > Gn(k9, H12) && (k9 = n);
    } else U8.push(Z11 = [
        k9 = n,
        H12 = n
    ]);
    t < F12 && (F12 = t), t > I10 && (I10 = t), B9 = r, W9 = n;
}
function qn() {
    Pn.point = $n;
}
function zn() {
    Z11[0] = k9, Z11[1] = H12, Pn.point = An, B9 = null;
}
function jn(n, t) {
    if (B9) {
        var r = n - W9;
        D12.add(s20(r) > 180 ? r + (r > 0 ? 360 : -360) : r);
    } else X11 = n, Y11 = t;
    Q9.point(n, t), $n(n, t);
}
function Ln() {
    Q9.lineStart();
}
function bn() {
    jn(X11, Y11), Q9.lineEnd(), s20(D12) > i17 && (k9 = -(H12 = 180)), Z11[0] = k9, Z11[1] = H12, B9 = null;
}
function Gn(n, t) {
    return (t -= n) < 0 ? t + 360 : t;
}
var Fn = {
    sphere: C9,
    point: Hn,
    lineStart: Wn,
    lineEnd: Bn,
    polygonStart: function() {
        Fn.lineStart = Dn, Fn.lineEnd = Un;
    },
    polygonEnd: function() {
        Fn.lineStart = Wn, Fn.lineEnd = Bn;
    }
};
function Hn(n, t) {
    n *= f14;
    var r = g14(t *= f14);
    In(r * g14(n), r * m14(n), m14(t));
}
function In(n, t, r) {
    ++pn, gn += (n - gn) / pn, vn += (t - vn) / pn, dn += (r - dn) / pn;
}
function Wn() {
    Fn.point = Xn;
}
function Xn(n, t) {
    n *= f14;
    var r = g14(t *= f14);
    Nn = r * g14(n), Rn = r * m14(n), Cn = m14(t), Fn.point = Yn, In(Nn, Rn, Cn);
}
function Yn(n, t) {
    n *= f14;
    var r = g14(t *= f14), i = r * g14(n), e = r * m14(n), o = m14(t), u = h18(w14((u = Rn * o - Cn * e) * u + (u = Cn * i - Nn * o) * u + (u = Nn * e - Rn * i) * u), Nn * i + Rn * e + Cn * o);
    hn += u, En += u * (Nn + (Nn = i)), yn += u * (Rn + (Rn = e)), Sn += u * (Cn + (Cn = o)), In(Nn, Rn, Cn);
}
function Bn() {
    Fn.point = Hn;
}
function Dn() {
    Fn.point = Zn;
}
function Un() {
    Jn(xn, _n), Fn.point = Hn;
}
function Zn(n, t) {
    xn = n, _n = t, n *= f14, t *= f14, Fn.point = Jn;
    var r = g14(t);
    Nn = r * g14(n), Rn = r * m14(n), Cn = m14(t), In(Nn, Rn, Cn);
}
function Jn(n, t) {
    n *= f14;
    var r = g14(t *= f14), i = r * g14(n), e = r * m14(n), o = m14(t), u = Rn * o - Cn * e, a = Cn * i - Nn * o, c = Nn * e - Rn * i, l = E10(u, a, c), s = N11(l), p = l && -s / l;
    mn.add(p * u), Mn.add(p * a), wn.add(p * c), hn += s, En += s * (Nn + (Nn = i)), yn += s * (Rn + (Rn = e)), Sn += s * (Cn + (Cn = o)), In(Nn, Rn, Cn);
}
function Kn(t) {
    pn = hn = gn = vn = dn = En = yn = Sn = 0, mn = new F6, Mn = new F6, wn = new F6, j11(t, Fn);
    var r = +mn, o = +Mn, u = +wn, a = E10(r, o, u);
    return a < e14 && (r = En, o = yn, u = Sn, hn < i17 && (r = gn, o = vn, u = dn), (a = E10(r, o, u)) < e14) ? [
        NaN,
        NaN
    ] : [
        h18(o, r) * l14,
        N11(u / a) * l14
    ];
}
function Vn(n, t) {
    function r(r, i) {
        return r = n(r, i), t(r[0], r[1]);
    }
    return n.invert && t.invert && (r.invert = function(r, i) {
        return (r = t.invert(r, i)) && n.invert(r[0], r[1]);
    }), r;
}
function nt5(n, t) {
    return s20(n) > o15 && (n -= Math.round(n / c16) * c16), [
        n,
        t
    ];
}
function tt7(n, t, r) {
    return (n %= c16) ? t || r ? Vn(it6(n), et4(t, r)) : it6(n) : t || r ? et4(t, r) : nt5;
}
function rt6(n) {
    return function(t, r) {
        return s20(t += n) > o15 && (t -= Math.round(t / c16) * c16), [
            t,
            r
        ];
    };
}
function it6(n) {
    var t = rt6(n);
    return t.invert = rt6(-n), t;
}
function et4(n, t) {
    var r = g14(n), i = m14(n), e = g14(t), o = m14(t);
    function u(n, t) {
        var u = g14(t), a = g14(n) * u, c = m14(n) * u, l = m14(t), f = l * r + a * i;
        return [
            h18(c * e - f * o, a * r - l * i),
            N11(f * e + c * o)
        ];
    }
    return u.invert = function(n, t) {
        var u = g14(t), a = g14(n) * u, c = m14(n) * u, l = m14(t), f = l * e - c * o;
        return [
            h18(c * e + l * o, a * r + f * i),
            N11(f * r - a * i)
        ];
    }, u;
}
function ot6(n) {
    function t(t) {
        return (t = n(t[0] * f14, t[1] * f14))[0] *= l14, t[1] *= l14, t;
    }
    return n = tt7(n[0] * f14, n[1] * f14, n.length > 2 ? n[2] * f14 : 0), t.invert = function(t) {
        return (t = n.invert(t[0] * f14, t[1] * f14))[0] *= l14, t[1] *= l14, t;
    }, t;
}
function ut4(n, t, r, i, e, o) {
    if (r) {
        var u = g14(t), a = m14(t), l = i * r;
        null == e ? (e = t + i * c16, o = t - l / 2) : (e = at5(u, e), o = at5(u, o), (i > 0 ? e < o : e > o) && (e += i * c16));
        for(var f, s = e; i > 0 ? s > o : s < o; s -= l)f = on([
            u,
            -a * g14(s),
            -a * m14(s)
        ]), n.point(f[0], f[1]);
    }
}
function at5(n, t) {
    (t = un1(t))[0] -= n, sn(t);
    var r = _8(-t[1]);
    return ((-t[2] < 0 ? -r : r) + c16 - i17) % c16;
}
function lt4() {
    var n, t = [];
    return {
        point: function(t, r, i) {
            n.push([
                t,
                r,
                i
            ]);
        },
        lineStart: function() {
            t.push(n = []);
        },
        lineEnd: C9,
        rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
        },
        result: function() {
            var r = t;
            return t = [], n = null, r;
        }
    };
}
function ft4(n, t) {
    return s20(n[0] - t[0]) < i17 && s20(n[1] - t[1]) < i17;
}
function st5(n, t, r, i) {
    this.x = n, this.z = t, this.o = r, this.e = i, this.v = !1, this.n = this.p = null;
}
function pt2(n, t, r, i, e) {
    var o, u, a = [], c = [];
    if (n.forEach(function(n) {
        if (!((t = n.length - 1) <= 0)) {
            var t, r, i = n[0], u = n[t];
            if (ft4(i, u)) {
                if (!i[2] && !u[2]) {
                    for(e.lineStart(), o = 0; o < t; ++o)e.point((i = n[o])[0], i[1]);
                    return void e.lineEnd();
                }
                u[0] += 2e-6;
            }
            a.push(r = new st5(i, n, null, !0)), c.push(r.o = new st5(i, null, r, !1)), a.push(r = new st5(u, n, null, !1)), c.push(r.o = new st5(u, null, r, !0));
        }
    }), a.length) {
        for(c.sort(t), ht5(a), ht5(c), o = 0, u = c.length; o < u; ++o)c[o].e = r = !r;
        for(var l, f, s = a[0];;){
            for(var p = s, h = !0; p.v;)if ((p = p.n) === s) return;
            l = p.z, e.lineStart();
            do {
                if (p.v = p.o.v = !0, p.e) {
                    if (h) for(o = 0, u = l.length; o < u; ++o)e.point((f = l[o])[0], f[1]);
                    else i(p.x, p.n.x, 1, e);
                    p = p.n;
                } else {
                    if (h) for(l = p.p.z, o = l.length - 1; o >= 0; --o)e.point((f = l[o])[0], f[1]);
                    else i(p.x, p.p.x, -1, e);
                    p = p.p;
                }
                l = (p = p.o).z, h = !h;
            }while (!p.v)
            e.lineEnd();
        }
    }
}
function ht5(n) {
    if (t = n.length) {
        for(var t, r, i = 0, e = n[0]; ++i < t;)e.n = r = n[i], r.p = e, e = r;
        e.n = r = n[0], r.p = e;
    }
}
function gt3(n) {
    return s20(n[0]) <= o15 ? n[0] : M13(n[0]) * ((s20(n[0]) + o15) % c16 - o15);
}
function vt3(t, r) {
    var e = gt3(r), l = r[1], f = m14(l), s = [
        m14(e),
        -g14(e),
        0
    ], p = 0, v = 0, d = new F6;
    1 === f ? l = u13 + i17 : -1 === f && (l = -u13 - i17);
    for(var E = 0, y = t.length; E < y; ++E)if (M = (S = t[E]).length) for(var S, M, w = S[M - 1], x = gt3(w), _ = w[1] / 2 + a13, R = m14(_), C = g14(_), P = 0; P < M; ++P, x = $, R = z, C = j, w = A){
        var A = S[P], $ = gt3(A), q = A[1] / 2 + a13, z = m14(q), j = g14(q), L = $ - x, b = L >= 0 ? 1 : -1, G = b * L, O = G > o15, T = R * z;
        if (d.add(h18(T * b * m14(G), C * j + T * g14(G))), p += O ? L + b * c16 : L, O ^ x >= e ^ $ >= e) {
            var k = cn(un1(w), un1(A));
            sn(k);
            var F = cn(s, k);
            sn(F);
            var H = (O ^ L >= 0 ? -1 : 1) * N11(F[2]);
            (l > H || l === H && (k[0] || k[1])) && (v += O ^ L >= 0 ? 1 : -1);
        }
    }
    return (p < -i17 || p < i17 && d < -1e-12) ^ 1 & v;
}
function dt2(n, r, i, e) {
    return function(o) {
        var u, a, c, l = r(o), f = lt4(), s = r(f), p = !1, h = {
            point: g,
            lineStart: d,
            lineEnd: E,
            polygonStart: function() {
                h.point = y, h.lineStart = S, h.lineEnd = m, a = [], u = [];
            },
            polygonEnd: function() {
                h.point = g, h.lineStart = d, h.lineEnd = E, a = gt1(a);
                var n = vt3(u, e);
                a.length ? (p || (o.polygonStart(), p = !0), pt2(a, yt2, n, i, o)) : n && (p || (o.polygonStart(), p = !0), o.lineStart(), i(null, null, 1, o), o.lineEnd()), p && (o.polygonEnd(), p = !1), a = u = null;
            },
            sphere: function() {
                o.polygonStart(), o.lineStart(), i(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
        };
        function g(t, r) {
            n(t, r) && o.point(t, r);
        }
        function v(n, t) {
            l.point(n, t);
        }
        function d() {
            h.point = v, l.lineStart();
        }
        function E() {
            h.point = g, l.lineEnd();
        }
        function y(n, t) {
            c.push([
                n,
                t
            ]), s.point(n, t);
        }
        function S() {
            s.lineStart(), c = [];
        }
        function m() {
            y(c[0][0], c[0][1]), s.lineEnd();
            var n, t, r, i, e = s.clean(), l = f.result(), h = l.length;
            if (c.pop(), u.push(c), c = null, h) if (1 & e) {
                if ((t = (r = l[0]).length - 1) > 0) {
                    for(p || (o.polygonStart(), p = !0), o.lineStart(), n = 0; n < t; ++n)o.point((i = r[n])[0], i[1]);
                    o.lineEnd();
                }
            } else h > 1 && 2 & e && l.push(l.pop().concat(l.shift())), a.push(l.filter(Et2));
        }
        return h;
    };
}
function Et2(n) {
    return n.length > 1;
}
function yt2(n, t) {
    return ((n = n.x)[0] < 0 ? n[1] - u13 - i17 : u13 - n[1]) - ((t = t.x)[0] < 0 ? t[1] - u13 - i17 : u13 - t[1]);
}
nt5.invert = nt5;
var St1 = dt2(function() {
    return !0;
}, function(n) {
    var t, r = NaN, e = NaN, a = NaN;
    return {
        lineStart: function() {
            n.lineStart(), t = 1;
        },
        point: function(c, l) {
            var f = c > 0 ? o15 : -o15, h = s20(c - r);
            s20(h - o15) < i17 ? (n.point(r, e = (e + l) / 2 > 0 ? u13 : -u13), n.point(a, e), n.lineEnd(), n.lineStart(), n.point(f, e), n.point(c, e), t = 0) : a !== f && h >= o15 && (s20(r - a) < i17 && (r -= a * i17), s20(c - f) < i17 && (c -= f * i17), e = function(n, t, r, e) {
                var o, u, a = m14(n - r);
                return s20(a) > i17 ? p13((m14(t) * (u = g14(e)) * m14(r) - m14(e) * (o = g14(t)) * m14(n)) / (o * u * a)) : (t + e) / 2;
            }(r, e, c, l), n.point(a, e), n.lineEnd(), n.lineStart(), n.point(f, e), t = 0), n.point(r = c, e = l), a = f;
        },
        lineEnd: function() {
            n.lineEnd(), r = e = NaN;
        },
        clean: function() {
            return 2 - t;
        }
    };
}, function(n, t, r, e) {
    var a;
    if (null == n) a = r * u13, e.point(-o15, a), e.point(0, a), e.point(o15, a), e.point(o15, 0), e.point(o15, -a), e.point(0, -a), e.point(-o15, -a), e.point(-o15, 0), e.point(-o15, a);
    else if (s20(n[0] - t[0]) > i17) {
        var c = n[0] < t[0] ? o15 : -o15;
        a = r * c / 2, e.point(-c, a), e.point(0, a), e.point(c, a);
    } else e.point(t[0], t[1]);
}, [
    -o15,
    -u13
]);
function mt3(n) {
    var t = g14(n), r = 2 * f14, e = t > 0, u = s20(t) > i17;
    function a(n, r) {
        return g14(n) * g14(r) > t;
    }
    function c(n, r, e) {
        var u = [
            1,
            0,
            0
        ], a = cn(un1(n), un1(r)), c = an(a, a), l = a[0], f = c - l * l;
        if (!f) return !e && n;
        var p = t * c / f, h = -t * l / f, g = cn(u, a), v = fn(u, p);
        ln(v, fn(a, h));
        var d = g, E = an(v, d), y = an(d, d), S = E * E - y * (an(v, v) - 1);
        if (!(S < 0)) {
            var m = w14(S), M = fn(d, (-E - m) / y);
            if (ln(M, v), M = on(M), !e) return M;
            var x, _ = n[0], N = r[0], R = n[1], C = r[1];
            N < _ && (x = _, _ = N, N = x);
            var P = N - _, A = s20(P - o15) < i17;
            if (!A && C < R && (x = R, R = C, C = x), A || P < i17 ? A ? R + C > 0 ^ M[1] < (s20(M[0] - _) < i17 ? R : C) : R <= M[1] && M[1] <= C : P > o15 ^ (_ <= M[0] && M[0] <= N)) {
                var $ = fn(d, (-E + m) / y);
                return ln($, v), [
                    M,
                    on($)
                ];
            }
        }
    }
    function l(t, r) {
        var i = e ? n : o15 - n, u = 0;
        return t < -i ? u |= 1 : t > i && (u |= 2), r < -i ? u |= 4 : r > i && (u |= 8), u;
    }
    return dt2(a, function(n) {
        var t, r, i, f, s;
        return {
            lineStart: function() {
                f = i = !1, s = 1;
            },
            point: function(p, h) {
                var g, v = [
                    p,
                    h
                ], d = a(p, h), E = e ? d ? 0 : l(p, h) : d ? l(p + (p < 0 ? o15 : -o15), h) : 0;
                if (!t && (f = i = d) && n.lineStart(), d !== i && (!(g = c(t, v)) || ft4(t, g) || ft4(v, g)) && (v[2] = 1), d !== i) s = 0, d ? (n.lineStart(), g = c(v, t), n.point(g[0], g[1])) : (g = c(t, v), n.point(g[0], g[1], 2), n.lineEnd()), t = g;
                else if (u && t && e ^ d) {
                    var y;
                    E & r || !(y = c(v, t, !0)) || (s = 0, e ? (n.lineStart(), n.point(y[0][0], y[0][1]), n.point(y[1][0], y[1][1]), n.lineEnd()) : (n.point(y[1][0], y[1][1]), n.lineEnd(), n.lineStart(), n.point(y[0][0], y[0][1], 3)));
                }
                !d || t && ft4(t, v) || n.point(v[0], v[1]), t = v, i = d, r = E;
            },
            lineEnd: function() {
                i && n.lineEnd(), t = null;
            },
            clean: function() {
                return s | (f && i) << 1;
            }
        };
    }, function(t, i, e, o) {
        ut4(o, n, r, e, t, i);
    }, e ? [
        0,
        -n
    ] : [
        -o15,
        n - o15
    ]);
}
var Mt1, wt1, xt2, _t2, Nt2 = 1e9, Rt1 = -Nt2;
function Ct1(n, r, e, o) {
    function u(t, i) {
        return n <= t && t <= e && r <= i && i <= o;
    }
    function a(t, i, u, a) {
        var l = 0, s = 0;
        if (null == t || (l = c(t, u)) !== (s = c(i, u)) || f(t, i) < 0 ^ u > 0) do {
            a.point(0 === l || 3 === l ? n : e, l > 1 ? o : r);
        }while ((l = (l + u + 4) % 4) !== s)
        else a.point(i[0], i[1]);
    }
    function c(t, o) {
        return s20(t[0] - n) < i17 ? o > 0 ? 0 : 3 : s20(t[0] - e) < i17 ? o > 0 ? 2 : 1 : s20(t[1] - r) < i17 ? o > 0 ? 1 : 0 : o > 0 ? 3 : 2;
    }
    function l(n, t) {
        return f(n.x, t.x);
    }
    function f(n, t) {
        var r = c(n, 1), i = c(t, 1);
        return r !== i ? r - i : 0 === r ? t[1] - n[1] : 1 === r ? n[0] - t[0] : 2 === r ? n[1] - t[1] : t[0] - n[0];
    }
    return function(i) {
        var c, f, s, p, h, g, v, d, E, y, S, m = i, M = lt4(), w = {
            point: x,
            lineStart: function() {
                w.point = _, f && f.push(s = []);
                y = !0, E = !1, v = d = NaN;
            },
            lineEnd: function() {
                c && (_(p, h), g && E && M.rejoin(), c.push(M.result()));
                w.point = x, E && m.lineEnd();
            },
            polygonStart: function() {
                m = M, c = [], f = [], S = !0;
            },
            polygonEnd: function() {
                var r = function() {
                    for(var t = 0, r = 0, i = f.length; r < i; ++r)for(var e, u, a = f[r], c = 1, l = a.length, s = a[0], p = s[0], h = s[1]; c < l; ++c)e = p, u = h, p = (s = a[c])[0], h = s[1], u <= o ? h > o && (p - e) * (o - u) > (h - u) * (n - e) && ++t : h <= o && (p - e) * (o - u) < (h - u) * (n - e) && --t;
                    return t;
                }(), e = S && r, u = (c = gt1(c)).length;
                (e || u) && (i.polygonStart(), e && (i.lineStart(), a(null, null, 1, i), i.lineEnd()), u && pt2(c, l, r, a, i), i.polygonEnd());
                m = i, c = f = s = null;
            }
        };
        function x(n, t) {
            u(n, t) && m.point(n, t);
        }
        function _(t, i) {
            var a = u(t, i);
            if (f && s.push([
                t,
                i
            ]), y) p = t, h = i, g = a, y = !1, a && (m.lineStart(), m.point(t, i));
            else if (a && E) m.point(t, i);
            else {
                var c = [
                    v = Math.max(Rt1, Math.min(Nt2, v)),
                    d = Math.max(Rt1, Math.min(Nt2, d))
                ], l = [
                    t = Math.max(Rt1, Math.min(Nt2, t)),
                    i = Math.max(Rt1, Math.min(Nt2, i))
                ];
                !function(n, t, r, i, e, o) {
                    var u, a = n[0], c = n[1], l = 0, f = 1, s = t[0] - a, p = t[1] - c;
                    if (u = r - a, s || !(u > 0)) {
                        if (u /= s, s < 0) {
                            if (u < l) return;
                            u < f && (f = u);
                        } else if (s > 0) {
                            if (u > f) return;
                            u > l && (l = u);
                        }
                        if (u = e - a, s || !(u < 0)) {
                            if (u /= s, s < 0) {
                                if (u > f) return;
                                u > l && (l = u);
                            } else if (s > 0) {
                                if (u < l) return;
                                u < f && (f = u);
                            }
                            if (u = i - c, p || !(u > 0)) {
                                if (u /= p, p < 0) {
                                    if (u < l) return;
                                    u < f && (f = u);
                                } else if (p > 0) {
                                    if (u > f) return;
                                    u > l && (l = u);
                                }
                                if (u = o - c, p || !(u < 0)) {
                                    if (u /= p, p < 0) {
                                        if (u > f) return;
                                        u > l && (l = u);
                                    } else if (p > 0) {
                                        if (u < l) return;
                                        u < f && (f = u);
                                    }
                                    return l > 0 && (n[0] = a + l * s, n[1] = c + l * p), f < 1 && (t[0] = a + f * s, t[1] = c + f * p), !0;
                                }
                            }
                        }
                    }
                }(c, l, n, r, e, o) ? a && (m.lineStart(), m.point(t, i), S = !1) : (E || (m.lineStart(), m.point(c[0], c[1])), m.point(l[0], l[1]), a || m.lineEnd(), S = !1);
            }
            v = t, d = i, E = a;
        }
        return w;
    };
}
var At2 = {
    sphere: C9,
    point: C9,
    lineStart: function() {
        At2.point = qt3, At2.lineEnd = $t;
    },
    lineEnd: C9,
    polygonStart: C9,
    polygonEnd: C9
};
function $t() {
    At2.point = At2.lineEnd = C9;
}
function qt3(n, t) {
    wt1 = n *= f14, xt2 = m14(t *= f14), _t2 = g14(t), At2.point = zt1;
}
function zt1(n, t) {
    n *= f14;
    var r = m14(t *= f14), i = g14(t), e = s20(n - wt1), o = g14(e), u = i * m14(e), a = _t2 * r - xt2 * i * o, c = xt2 * r + _t2 * i * o;
    Mt1.add(h18(w14(u * u + a * a), c)), wt1 = n, xt2 = r, _t2 = i;
}
function jt2(t) {
    return Mt1 = new F6, j11(t, At2), +Mt1;
}
var Lt1 = [
    null,
    null
], bt2 = {
    type: "LineString",
    coordinates: Lt1
};
function Gt1(n, t) {
    return Lt1[0] = n, Lt1[1] = t, jt2(bt2);
}
var Tt2 = {
    Sphere: function() {
        return !0;
    },
    Point: function(n, t) {
        return Ft1(n.coordinates, t);
    },
    MultiPoint: function(n, t) {
        for(var r = n.coordinates, i = -1, e = r.length; ++i < e;)if (Ft1(r[i], t)) return !0;
        return !1;
    },
    LineString: function(n, t) {
        return Ht1(n.coordinates, t);
    },
    MultiLineString: function(n, t) {
        for(var r = n.coordinates, i = -1, e = r.length; ++i < e;)if (Ht1(r[i], t)) return !0;
        return !1;
    },
    Polygon: function(n, t) {
        return It1(n.coordinates, t);
    },
    MultiPolygon: function(n, t) {
        for(var r = n.coordinates, i = -1, e = r.length; ++i < e;)if (It1(r[i], t)) return !0;
        return !1;
    },
    GeometryCollection: function(n, t) {
        for(var r = n.geometries, i = -1, e = r.length; ++i < e;)if (kt1(r[i], t)) return !0;
        return !1;
    }
};
function kt1(n, t) {
    return !(!n || !Tt2.hasOwnProperty(n.type)) && Tt2[n.type](n, t);
}
function Ft1(n, t) {
    return 0 === Gt1(n, t);
}
function Ht1(n, t) {
    for(var r, i, o, u = 0, a = n.length; u < a; u++){
        if (0 === (i = Gt1(n[u], t))) return !0;
        if (u > 0 && (o = Gt1(n[u], n[u - 1])) > 0 && r <= o && i <= o && (r + i - o) * (1 - Math.pow((r - i) / o, 2)) < e14 * o) return !0;
        r = i;
    }
    return !1;
}
function It1(n, t) {
    return !!vt3(n.map(Wt1), Xt1(t));
}
function Wt1(n) {
    return (n = n.map(Xt1)).pop(), n;
}
function Xt1(n) {
    return [
        n[0] * f14,
        n[1] * f14
    ];
}
function Bt(n, t, e) {
    var o = Nt1(n, t - i17, e).concat(t);
    return function(n) {
        return o.map(function(t) {
            return [
                n,
                t
            ];
        });
    };
}
function Dt2(n, t, e) {
    var o = Nt1(n, t - i17, e).concat(t);
    return function(n) {
        return o.map(function(t) {
            return [
                t,
                n
            ];
        });
    };
}
function Ut1() {
    var n, t, e, o, u, a, c, l, f, p, h, g, d = 10, E = d, y = 90, S = 360, m = 2.5;
    function M() {
        return {
            type: "MultiLineString",
            coordinates: w()
        };
    }
    function w() {
        return Nt1(v15(o / y) * y, e, y).map(h).concat(Nt1(v15(l / S) * S, c, S).map(g)).concat(Nt1(v15(t / d) * d, n, d).filter(function(n) {
            return s20(n % y) > i17;
        }).map(f)).concat(Nt1(v15(a / E) * E, u, E).filter(function(n) {
            return s20(n % S) > i17;
        }).map(p));
    }
    return M.lines = function() {
        return w().map(function(n) {
            return {
                type: "LineString",
                coordinates: n
            };
        });
    }, M.outline = function() {
        return {
            type: "Polygon",
            coordinates: [
                h(o).concat(g(c).slice(1), h(e).reverse().slice(1), g(l).reverse().slice(1))
            ]
        };
    }, M.extent = function(n) {
        return arguments.length ? M.extentMajor(n).extentMinor(n) : M.extentMinor();
    }, M.extentMajor = function(n) {
        return arguments.length ? (o = +n[0][0], e = +n[1][0], l = +n[0][1], c = +n[1][1], o > e && (n = o, o = e, e = n), l > c && (n = l, l = c, c = n), M.precision(m)) : [
            [
                o,
                l
            ],
            [
                e,
                c
            ]
        ];
    }, M.extentMinor = function(r) {
        return arguments.length ? (t = +r[0][0], n = +r[1][0], a = +r[0][1], u = +r[1][1], t > n && (r = t, t = n, n = r), a > u && (r = a, a = u, u = r), M.precision(m)) : [
            [
                t,
                a
            ],
            [
                n,
                u
            ]
        ];
    }, M.step = function(n) {
        return arguments.length ? M.stepMajor(n).stepMinor(n) : M.stepMinor();
    }, M.stepMajor = function(n) {
        return arguments.length ? (y = +n[0], S = +n[1], M) : [
            y,
            S
        ];
    }, M.stepMinor = function(n) {
        return arguments.length ? (d = +n[0], E = +n[1], M) : [
            d,
            E
        ];
    }, M.precision = function(r) {
        return arguments.length ? (m = +r, f = Bt(a, u, 90), p = Dt2(t, n, m), h = Bt(l, c, 90), g = Dt2(o, e, m), M) : m;
    }, M.extentMajor([
        [
            -180,
            -89.999999
        ],
        [
            180,
            89.999999
        ]
    ]).extentMinor([
        [
            -180,
            -80.000001
        ],
        [
            180,
            80.000001
        ]
    ]);
}
function Zt1() {
    return Ut1()();
}
var Kt1, Qt1, Vt1, nr1, tr1 = (n)=>n, rr2 = new F6, ir1 = new F6, er = {
    point: C9,
    lineStart: C9,
    lineEnd: C9,
    polygonStart: function() {
        er.lineStart = or1, er.lineEnd = cr1;
    },
    polygonEnd: function() {
        er.lineStart = er.lineEnd = er.point = C9, rr2.add(s20(ir1)), ir1 = new F6;
    },
    result: function() {
        var t = rr2 / 2;
        return rr2 = new F6, t;
    }
};
function or1() {
    er.point = ur1;
}
function ur1(n, t) {
    er.point = ar1, Kt1 = Vt1 = n, Qt1 = nr1 = t;
}
function ar1(n, t) {
    ir1.add(nr1 * n - Vt1 * t), Vt1 = n, nr1 = t;
}
function cr1() {
    ar1(Kt1, Qt1);
}
var lr1 = 1 / 0, fr1 = lr1, sr1 = -lr1, pr1 = sr1, hr1 = {
    point: function(n, t) {
        n < lr1 && (lr1 = n);
        n > sr1 && (sr1 = n);
        t < fr1 && (fr1 = t);
        t > pr1 && (pr1 = t);
    },
    lineStart: C9,
    lineEnd: C9,
    polygonStart: C9,
    polygonEnd: C9,
    result: function() {
        var n = [
            [
                lr1,
                fr1
            ],
            [
                sr1,
                pr1
            ]
        ];
        return sr1 = pr1 = -(fr1 = lr1 = 1 / 0), n;
    }
};
var gr1, vr1, dr1, Er1, yr1 = 0, Sr1 = 0, mr1 = 0, Mr1 = 0, wr1 = 0, xr1 = 0, _r = 0, Nr1 = 0, Rr = 0, Cr = {
    point: Pr1,
    lineStart: Ar1,
    lineEnd: zr1,
    polygonStart: function() {
        Cr.lineStart = jr1, Cr.lineEnd = Lr;
    },
    polygonEnd: function() {
        Cr.point = Pr1, Cr.lineStart = Ar1, Cr.lineEnd = zr1;
    },
    result: function() {
        var n = Rr ? [
            _r / Rr,
            Nr1 / Rr
        ] : xr1 ? [
            Mr1 / xr1,
            wr1 / xr1
        ] : mr1 ? [
            yr1 / mr1,
            Sr1 / mr1
        ] : [
            NaN,
            NaN
        ];
        return yr1 = Sr1 = mr1 = Mr1 = wr1 = xr1 = _r = Nr1 = Rr = 0, n;
    }
};
function Pr1(n, t) {
    yr1 += n, Sr1 += t, ++mr1;
}
function Ar1() {
    Cr.point = $r1;
}
function $r1(n, t) {
    Cr.point = qr1, Pr1(dr1 = n, Er1 = t);
}
function qr1(n, t) {
    var r = n - dr1, i = t - Er1, e = w14(r * r + i * i);
    Mr1 += e * (dr1 + n) / 2, wr1 += e * (Er1 + t) / 2, xr1 += e, Pr1(dr1 = n, Er1 = t);
}
function zr1() {
    Cr.point = Pr1;
}
function jr1() {
    Cr.point = br1;
}
function Lr() {
    Gr(gr1, vr1);
}
function br1(n, t) {
    Cr.point = Gr, Pr1(gr1 = dr1 = n, vr1 = Er1 = t);
}
function Gr(n, t) {
    var r = n - dr1, i = t - Er1, e = w14(r * r + i * i);
    Mr1 += e * (dr1 + n) / 2, wr1 += e * (Er1 + t) / 2, xr1 += e, _r += (e = Er1 * n - dr1 * t) * (dr1 + n), Nr1 += e * (Er1 + t), Rr += 3 * e, Pr1(dr1 = n, Er1 = t);
}
function Or(n) {
    this._context = n;
}
Or.prototype = {
    _radius: 4.5,
    pointRadius: function(n) {
        return this._radius = n, this;
    },
    polygonStart: function() {
        this._line = 0;
    },
    polygonEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._point = 0;
    },
    lineEnd: function() {
        0 === this._line && this._context.closePath(), this._point = NaN;
    },
    point: function(n, t) {
        switch(this._point){
            case 0:
                this._context.moveTo(n, t), this._point = 1;
                break;
            case 1:
                this._context.lineTo(n, t);
                break;
            default:
                this._context.moveTo(n + this._radius, t), this._context.arc(n, t, this._radius, 0, c16);
        }
    },
    result: C9
};
var Tr1, kr, Fr1, Hr, Ir1, Wr1 = new F6, Xr = {
    point: C9,
    lineStart: function() {
        Xr.point = Yr;
    },
    lineEnd: function() {
        Tr1 && Br1(kr, Fr1), Xr.point = C9;
    },
    polygonStart: function() {
        Tr1 = !0;
    },
    polygonEnd: function() {
        Tr1 = null;
    },
    result: function() {
        var t = +Wr1;
        return Wr1 = new F6, t;
    }
};
function Yr(n, t) {
    Xr.point = Br1, kr = Hr = n, Fr1 = Ir1 = t;
}
function Br1(n, t) {
    Hr -= n, Ir1 -= t, Wr1.add(w14(Hr * Hr + Ir1 * Ir1)), Hr = n, Ir1 = t;
}
let Dr, Ur, Zr, Jr;
class Kr {
    constructor(n){
        this._append = null == n ? Qr : function(n) {
            const t = Math.floor(n);
            if (!(t >= 0)) throw new RangeError(`invalid digits: ${n}`);
            if (t > 15) return Qr;
            if (t !== Dr) {
                const n = 10 ** t;
                Dr = t, Ur = function(t) {
                    let r = 1;
                    this._ += t[0];
                    for(const i = t.length; r < i; ++r)this._ += Math.round(arguments[r] * n) / n + t[r];
                };
            }
            return Ur;
        }(n), this._radius = 4.5, this._ = "";
    }
    pointRadius(n) {
        return this._radius = +n, this;
    }
    polygonStart() {
        this._line = 0;
    }
    polygonEnd() {
        this._line = NaN;
    }
    lineStart() {
        this._point = 0;
    }
    lineEnd() {
        0 === this._line && (this._ += "Z"), this._point = NaN;
    }
    point(n, t) {
        switch(this._point){
            case 0:
                this._append`M${n},${t}`, this._point = 1;
                break;
            case 1:
                this._append`L${n},${t}`;
                break;
            default:
                if (this._append`M${n},${t}`, this._radius !== Zr || this._append !== Ur) {
                    const n = this._radius, t = this._;
                    this._ = "", this._append`m0,${n}a${n},${n} 0 1,1 0,${-2 * n}a${n},${n} 0 1,1 0,${2 * n}z`, Zr = n, Ur = this._append, Jr = this._, this._ = t;
                }
                this._ += Jr;
        }
    }
    result() {
        const n = this._;
        return this._ = "", n.length ? n : null;
    }
}
function Qr(n) {
    let t = 1;
    this._ += n[0];
    for(const r = n.length; t < r; ++t)this._ += arguments[t] + n[t];
}
function Vr1(n, t) {
    let r, i, e = 3, o = 4.5;
    function u(n) {
        return n && ("function" == typeof o && i.pointRadius(+o.apply(this, arguments)), j11(n, r(i))), i.result();
    }
    return u.area = function(n) {
        return j11(n, r(er)), er.result();
    }, u.measure = function(n) {
        return j11(n, r(Xr)), Xr.result();
    }, u.bounds = function(n) {
        return j11(n, r(hr1)), hr1.result();
    }, u.centroid = function(n) {
        return j11(n, r(Cr)), Cr.result();
    }, u.projection = function(t) {
        return arguments.length ? (r = null == t ? (n = null, tr1) : (n = t).stream, u) : n;
    }, u.context = function(n) {
        return arguments.length ? (i = null == n ? (t = null, new Kr(e)) : new Or(t = n), "function" != typeof o && i.pointRadius(o), u) : t;
    }, u.pointRadius = function(n) {
        return arguments.length ? (o = "function" == typeof n ? n : (i.pointRadius(+n), +n), u) : o;
    }, u.digits = function(n) {
        if (!arguments.length) return e;
        if (null == n) e = null;
        else {
            const t = Math.floor(n);
            if (!(t >= 0)) throw new RangeError(`invalid digits: ${n}`);
            e = t;
        }
        return null === t && (i = new Kr(e)), u;
    }, u.projection(n).digits(e).context(t);
}
function ni(n) {
    return {
        stream: ti(n)
    };
}
function ti(n) {
    return function(t) {
        var r = new ri;
        for(var i in n)r[i] = n[i];
        return r.stream = t, r;
    };
}
function ri() {}
function ii(n, t, r) {
    var i = n.clipExtent && n.clipExtent();
    return n.scale(150).translate([
        0,
        0
    ]), null != i && n.clipExtent(null), j11(r, n.stream(hr1)), t(hr1.result()), null != i && n.clipExtent(i), n;
}
function ei(n, t, r) {
    return ii(n, function(r) {
        var i = t[1][0] - t[0][0], e = t[1][1] - t[0][1], o = Math.min(i / (r[1][0] - r[0][0]), e / (r[1][1] - r[0][1])), u = +t[0][0] + (i - o * (r[1][0] + r[0][0])) / 2, a = +t[0][1] + (e - o * (r[1][1] + r[0][1])) / 2;
        n.scale(150 * o).translate([
            u,
            a
        ]);
    }, r);
}
function oi(n, t, r) {
    return ei(n, [
        [
            0,
            0
        ],
        t
    ], r);
}
function ui(n, t, r) {
    return ii(n, function(r) {
        var i = +t, e = i / (r[1][0] - r[0][0]), o = (i - e * (r[1][0] + r[0][0])) / 2, u = -e * r[0][1];
        n.scale(150 * e).translate([
            o,
            u
        ]);
    }, r);
}
function ai(n, t, r) {
    return ii(n, function(r) {
        var i = +t, e = i / (r[1][1] - r[0][1]), o = -e * r[0][0], u = (i - e * (r[1][1] + r[0][1])) / 2;
        n.scale(150 * e).translate([
            o,
            u
        ]);
    }, r);
}
ri.prototype = {
    constructor: ri,
    point: function(n, t) {
        this.stream.point(n, t);
    },
    sphere: function() {
        this.stream.sphere();
    },
    lineStart: function() {
        this.stream.lineStart();
    },
    lineEnd: function() {
        this.stream.lineEnd();
    },
    polygonStart: function() {
        this.stream.polygonStart();
    },
    polygonEnd: function() {
        this.stream.polygonEnd();
    }
};
var ci = g14(30 * f14);
function li(n, t) {
    return +t ? function(n, t) {
        function r(e, o, u, a, c, l, f, p, g, v, d, E, y, S) {
            var m = f - e, M = p - o, x = m * m + M * M;
            if (x > 4 * t && y--) {
                var _ = a + v, R = c + d, C = l + E, P = w14(_ * _ + R * R + C * C), A = N11(C /= P), $ = s20(s20(C) - 1) < i17 || s20(u - g) < i17 ? (u + g) / 2 : h18(R, _), q = n($, A), z = q[0], j = q[1], L = z - e, b = j - o, G = M * L - m * b;
                (G * G / x > t || s20((m * L + M * b) / x - .5) > .3 || a * v + c * d + l * E < ci) && (r(e, o, u, a, c, l, z, j, $, _ /= P, R /= P, C, y, S), S.point(z, j), r(z, j, $, _, R, C, f, p, g, v, d, E, y, S));
            }
        }
        return function(t) {
            var i, e, o, u, a, c, l, f, s, p, h, g, v = {
                point: d,
                lineStart: E,
                lineEnd: S,
                polygonStart: function() {
                    t.polygonStart(), v.lineStart = m;
                },
                polygonEnd: function() {
                    t.polygonEnd(), v.lineStart = E;
                }
            };
            function d(r, i) {
                r = n(r, i), t.point(r[0], r[1]);
            }
            function E() {
                f = NaN, v.point = y, t.lineStart();
            }
            function y(i, e) {
                var o = un1([
                    i,
                    e
                ]), u = n(i, e);
                r(f, s, l, p, h, g, f = u[0], s = u[1], l = i, p = o[0], h = o[1], g = o[2], 16, t), t.point(f, s);
            }
            function S() {
                v.point = d, t.lineEnd();
            }
            function m() {
                E(), v.point = M, v.lineEnd = w;
            }
            function M(n, t) {
                y(i = n, t), e = f, o = s, u = p, a = h, c = g, v.point = y;
            }
            function w() {
                r(f, s, l, p, h, g, e, o, i, u, a, c, 16, t), v.lineEnd = S, S();
            }
            return v;
        };
    }(n, t) : function(n) {
        return ti({
            point: function(t, r) {
                t = n(t, r), this.stream.point(t[0], t[1]);
            }
        });
    }(n);
}
var fi = ti({
    point: function(n, t) {
        this.stream.point(n * f14, t * f14);
    }
});
function si(n, t, r, i, e, o) {
    if (!o) return function(n, t, r, i, e) {
        function o(o, u) {
            return [
                t + n * (o *= i),
                r - n * (u *= e)
            ];
        }
        return o.invert = function(o, u) {
            return [
                (o - t) / n * i,
                (r - u) / n * e
            ];
        }, o;
    }(n, t, r, i, e);
    var u = g14(o), a = m14(o), c = u * n, l = a * n, f = u / n, s = a / n, p = (a * r - u * t) / n, h = (a * t + u * r) / n;
    function v(n, o) {
        return [
            c * (n *= i) - l * (o *= e) + t,
            r - l * n - c * o
        ];
    }
    return v.invert = function(n, t) {
        return [
            i * (f * n - s * t + p),
            e * (h - s * n - f * t)
        ];
    }, v;
}
function pi(n) {
    return hi(function() {
        return n;
    })();
}
function hi(n) {
    var t, r, i, e, o, u, a, c, s, p, h = 150, g = 480, v = 250, d = 0, E = 0, y = 0, S = 0, m = 0, M = 0, x = 1, _ = 1, N = null, R = St1, C = null, P = tr1, A = .5;
    function $(n) {
        return c(n[0] * f14, n[1] * f14);
    }
    function q(n) {
        return (n = c.invert(n[0], n[1])) && [
            n[0] * l14,
            n[1] * l14
        ];
    }
    function z() {
        var n = si(h, 0, 0, x, _, M).apply(null, t(d, E)), i = si(h, g - n[0], v - n[1], x, _, M);
        return r = tt7(y, S, m), a = Vn(t, i), c = Vn(r, a), u = li(a, A), j();
    }
    function j() {
        return s = p = null, $;
    }
    return $.stream = function(n) {
        return s && p === n ? s : s = fi((function(n) {
            return ti({
                point: function(t, r) {
                    var i = n(t, r);
                    return this.stream.point(i[0], i[1]);
                }
            });
        })(r)(R(u(P(p = n)))));
    }, $.preclip = function(n) {
        return arguments.length ? (R = n, N = void 0, j()) : R;
    }, $.postclip = function(n) {
        return arguments.length ? (P = n, C = i = e = o = null, j()) : P;
    }, $.clipAngle = function(n) {
        return arguments.length ? (R = +n ? mt3(N = n * f14) : (N = null, St1), j()) : N * l14;
    }, $.clipExtent = function(n) {
        return arguments.length ? (P = null == n ? (C = i = e = o = null, tr1) : Ct1(C = +n[0][0], i = +n[0][1], e = +n[1][0], o = +n[1][1]), j()) : null == C ? null : [
            [
                C,
                i
            ],
            [
                e,
                o
            ]
        ];
    }, $.scale = function(n) {
        return arguments.length ? (h = +n, z()) : h;
    }, $.translate = function(n) {
        return arguments.length ? (g = +n[0], v = +n[1], z()) : [
            g,
            v
        ];
    }, $.center = function(n) {
        return arguments.length ? (d = n[0] % 360 * f14, E = n[1] % 360 * f14, z()) : [
            d * l14,
            E * l14
        ];
    }, $.rotate = function(n) {
        return arguments.length ? (y = n[0] % 360 * f14, S = n[1] % 360 * f14, m = n.length > 2 ? n[2] % 360 * f14 : 0, z()) : [
            y * l14,
            S * l14,
            m * l14
        ];
    }, $.angle = function(n) {
        return arguments.length ? (M = n % 360 * f14, z()) : M * l14;
    }, $.reflectX = function(n) {
        return arguments.length ? (x = n ? -1 : 1, z()) : x < 0;
    }, $.reflectY = function(n) {
        return arguments.length ? (_ = n ? -1 : 1, z()) : _ < 0;
    }, $.precision = function(n) {
        return arguments.length ? (u = li(a, A = n * n), j()) : w14(A);
    }, $.fitExtent = function(n, t) {
        return ei($, n, t);
    }, $.fitSize = function(n, t) {
        return oi($, n, t);
    }, $.fitWidth = function(n, t) {
        return ui($, n, t);
    }, $.fitHeight = function(n, t) {
        return ai($, n, t);
    }, function() {
        return t = n.apply(this, arguments), $.invert = t.invert && q, z();
    };
}
function gi(n) {
    var t = 0, r = o15 / 3, i = hi(n), e = i(t, r);
    return e.parallels = function(n) {
        return arguments.length ? i(t = n[0] * f14, r = n[1] * f14) : [
            t * l14,
            r * l14
        ];
    }, e;
}
function vi(n, t) {
    var r = m14(n), e = (r + m14(t)) / 2;
    if (s20(e) < i17) return function(n) {
        var t = g14(n);
        function r(n, r) {
            return [
                n * t,
                m14(r) / t
            ];
        }
        return r.invert = function(n, r) {
            return [
                n / t,
                N11(r * t)
            ];
        }, r;
    }(n);
    var u = 1 + r * (2 * e - r), a = w14(u) / e;
    function c(n, t) {
        var r = w14(u - 2 * e * m14(t)) / e;
        return [
            r * m14(n *= e),
            a - r * g14(n)
        ];
    }
    return c.invert = function(n, t) {
        var r = a - t, i = h18(n, s20(r)) * M13(r);
        return r * e < 0 && (i -= o15 * M13(n) * M13(r)), [
            i / e,
            N11((u - (n * n + r * r) * e * e) / (2 * e))
        ];
    }, c;
}
function di() {
    return gi(vi).scale(155.424).center([
        0,
        33.6442
    ]);
}
function Ei() {
    return di().parallels([
        29.5,
        45.5
    ]).scale(1070).translate([
        480,
        250
    ]).rotate([
        96,
        0
    ]).center([
        -.6,
        38.7
    ]);
}
function yi() {
    var n, t, r, e, o, u, a = Ei(), c = di().rotate([
        154,
        0
    ]).center([
        -2,
        58.5
    ]).parallels([
        55,
        65
    ]), l = di().rotate([
        157,
        0
    ]).center([
        -3,
        19.9
    ]).parallels([
        8,
        18
    ]), f = {
        point: function(n, t) {
            u = [
                n,
                t
            ];
        }
    };
    function s(n) {
        var t = n[0], i = n[1];
        return u = null, r.point(t, i), u || (e.point(t, i), u) || (o.point(t, i), u);
    }
    function p() {
        return n = t = null, s;
    }
    return s.invert = function(n) {
        var t = a.scale(), r = a.translate(), i = (n[0] - r[0]) / t, e = (n[1] - r[1]) / t;
        return (e >= .12 && e < .234 && i >= -.425 && i < -.214 ? c : e >= .166 && e < .234 && i >= -.214 && i < -.115 ? l : a).invert(n);
    }, s.stream = function(r) {
        return n && t === r ? n : (i = [
            a.stream(t = r),
            c.stream(r),
            l.stream(r)
        ], e = i.length, n = {
            point: function(n, t) {
                for(var r = -1; ++r < e;)i[r].point(n, t);
            },
            sphere: function() {
                for(var n = -1; ++n < e;)i[n].sphere();
            },
            lineStart: function() {
                for(var n = -1; ++n < e;)i[n].lineStart();
            },
            lineEnd: function() {
                for(var n = -1; ++n < e;)i[n].lineEnd();
            },
            polygonStart: function() {
                for(var n = -1; ++n < e;)i[n].polygonStart();
            },
            polygonEnd: function() {
                for(var n = -1; ++n < e;)i[n].polygonEnd();
            }
        });
        var i, e;
    }, s.precision = function(n) {
        return arguments.length ? (a.precision(n), c.precision(n), l.precision(n), p()) : a.precision();
    }, s.scale = function(n) {
        return arguments.length ? (a.scale(n), c.scale(.35 * n), l.scale(n), s.translate(a.translate())) : a.scale();
    }, s.translate = function(n) {
        if (!arguments.length) return a.translate();
        var t = a.scale(), u = +n[0], s = +n[1];
        return r = a.translate(n).clipExtent([
            [
                u - .455 * t,
                s - .238 * t
            ],
            [
                u + .455 * t,
                s + .238 * t
            ]
        ]).stream(f), e = c.translate([
            u - .307 * t,
            s + .201 * t
        ]).clipExtent([
            [
                u - .425 * t + i17,
                s + .12 * t + i17
            ],
            [
                u - .214 * t - i17,
                s + .234 * t - i17
            ]
        ]).stream(f), o = l.translate([
            u - .205 * t,
            s + .212 * t
        ]).clipExtent([
            [
                u - .214 * t + i17,
                s + .166 * t + i17
            ],
            [
                u - .115 * t - i17,
                s + .234 * t - i17
            ]
        ]).stream(f), p();
    }, s.fitExtent = function(n, t) {
        return ei(s, n, t);
    }, s.fitSize = function(n, t) {
        return oi(s, n, t);
    }, s.fitWidth = function(n, t) {
        return ui(s, n, t);
    }, s.fitHeight = function(n, t) {
        return ai(s, n, t);
    }, s.scale(1070);
}
function Si(n) {
    return function(t, r) {
        var i = g14(t), e = g14(r), o = n(i * e);
        return o === 1 / 0 ? [
            2,
            0
        ] : [
            o * e * m14(t),
            o * m14(r)
        ];
    };
}
function mi(n) {
    return function(t, r) {
        var i = w14(t * t + r * r), e = n(i), o = m14(e), u = g14(e);
        return [
            h18(t * o, i * u),
            N11(i && r * o / i)
        ];
    };
}
var Mi = Si(function(n) {
    return w14(2 / (1 + n));
});
function wi() {
    return pi(Mi).scale(124.75).clipAngle(179.999);
}
Mi.invert = mi(function(n) {
    return 2 * N11(n / 2);
});
var xi = Si(function(n) {
    return (n = _8(n)) && n / m14(n);
});
function _i() {
    return pi(xi).scale(79.4188).clipAngle(179.999);
}
function Ni(n, t) {
    return [
        n,
        y15(x12((u13 + t) / 2))
    ];
}
function Ri() {
    return Ci(Ni).scale(961 / c16);
}
function Ci(n) {
    var t, r, i, e = pi(n), u = e.center, a = e.scale, c = e.translate, l = e.clipExtent, f = null;
    function s() {
        var u = o15 * a(), c = e(ot6(e.rotate()).invert([
            0,
            0
        ]));
        return l(null == f ? [
            [
                c[0] - u,
                c[1] - u
            ],
            [
                c[0] + u,
                c[1] + u
            ]
        ] : n === Ni ? [
            [
                Math.max(c[0] - u, f),
                t
            ],
            [
                Math.min(c[0] + u, r),
                i
            ]
        ] : [
            [
                f,
                Math.max(c[1] - u, t)
            ],
            [
                r,
                Math.min(c[1] + u, i)
            ]
        ]);
    }
    return e.scale = function(n) {
        return arguments.length ? (a(n), s()) : a();
    }, e.translate = function(n) {
        return arguments.length ? (c(n), s()) : c();
    }, e.center = function(n) {
        return arguments.length ? (u(n), s()) : u();
    }, e.clipExtent = function(n) {
        return arguments.length ? (null == n ? f = t = r = i = null : (f = +n[0][0], t = +n[0][1], r = +n[1][0], i = +n[1][1]), s()) : null == f ? null : [
            [
                f,
                t
            ],
            [
                r,
                i
            ]
        ];
    }, s();
}
function Pi(n) {
    return x12((u13 + n) / 2);
}
function Ai(n, t) {
    var r = g14(n), e = n === t ? m14(n) : y15(r / g14(t)) / y15(Pi(t) / Pi(n)), a = r * S9(Pi(n), e) / e;
    if (!e) return Ni;
    function c(n, t) {
        a > 0 ? t < -u13 + i17 && (t = -u13 + i17) : t > u13 - i17 && (t = u13 - i17);
        var r = a / S9(Pi(t), e);
        return [
            r * m14(e * n),
            a - r * g14(e * n)
        ];
    }
    return c.invert = function(n, t) {
        var r = a - t, i = M13(e) * w14(n * n + r * r), c = h18(n, s20(r)) * M13(r);
        return r * e < 0 && (c -= o15 * M13(n) * M13(r)), [
            c / e,
            2 * p13(S9(a / i, 1 / e)) - u13
        ];
    }, c;
}
function $i() {
    return gi(Ai).scale(109.5).parallels([
        30,
        30
    ]);
}
function qi(n, t) {
    return [
        n,
        t
    ];
}
function zi() {
    return pi(qi).scale(152.63);
}
function ji(n, t) {
    var r = g14(n), e = n === t ? m14(n) : (r - g14(t)) / (t - n), u = r / e + n;
    if (s20(e) < i17) return qi;
    function a(n, t) {
        var r = u - t, i = e * n;
        return [
            r * m14(i),
            u - r * g14(i)
        ];
    }
    return a.invert = function(n, t) {
        var r = u - t, i = h18(n, s20(r)) * M13(r);
        return r * e < 0 && (i -= o15 * M13(n) * M13(r)), [
            i / e,
            u - M13(e) * w14(n * n + r * r)
        ];
    }, a;
}
function Li() {
    return gi(ji).scale(131.154).center([
        0,
        13.9389
    ]);
}
xi.invert = mi(function(n) {
    return n;
}), Ni.invert = function(n, t) {
    return [
        n,
        2 * p13(d13(t)) - u13
    ];
}, qi.invert = qi;
var bi = 1.340264, Gi = -.081106, Oi = 893e-6, Ti = .003796, ki = w14(3) / 2;
function Fi(n, t) {
    var r = N11(ki * m14(t)), i = r * r, e = i * i * i;
    return [
        n * g14(r) / (ki * (bi + 3 * Gi * i + e * (7 * Oi + 9 * Ti * i))),
        r * (bi + Gi * i + e * (Oi + Ti * i))
    ];
}
function Hi() {
    return pi(Fi).scale(177.158);
}
function Ii(n, t) {
    var r = g14(t), i = g14(n) * r;
    return [
        r * m14(n) / i,
        m14(t) / i
    ];
}
function Wi() {
    return pi(Ii).scale(144.049).clipAngle(60);
}
function Yi(n, t) {
    var r = t * t, i = r * r;
    return [
        n * (.8707 - .131979 * r + i * (i * (.003971 * r - .001529 * i) - .013791)),
        t * (1.007226 + r * (.015085 + i * (.028874 * r - .044475 - .005916 * i)))
    ];
}
function Di(n, t) {
    return [
        g14(t) * m14(n),
        m14(t)
    ];
}
function Ui() {
    return pi(Di).scale(249.5).clipAngle(90.000001);
}
function Zi(n, t) {
    var r = g14(t), i = 1 + g14(n) * r;
    return [
        r * m14(n) / i,
        m14(t) / i
    ];
}
function Ji() {
    return pi(Zi).scale(250).clipAngle(142);
}
function Ki(n, t) {
    return [
        y15(x12((u13 + t) / 2)),
        -n
    ];
}
function Qi() {
    var n = Ci(Ki), t = n.center, r = n.rotate;
    return n.center = function(n) {
        return arguments.length ? t([
            -n[1],
            n[0]
        ]) : [
            (n = t())[1],
            -n[0]
        ];
    }, n.rotate = function(n) {
        return arguments.length ? r([
            n[0],
            n[1],
            n.length > 2 ? n[2] + 90 : 90
        ]) : [
            (n = r())[0],
            n[1],
            n[2] - 90
        ];
    }, r([
        0,
        0,
        90
    ]).scale(159.155);
}
Fi.invert = function(n, t) {
    for(var r, i = t, o = i * i, u = o * o * o, a = 0; a < 12 && (u = (o = (i -= r = (i * (bi + Gi * o + u * (Oi + Ti * o)) - t) / (bi + 3 * Gi * o + u * (7 * Oi + 9 * Ti * o))) * i) * o * o, !(s20(r) < e14)); ++a);
    return [
        ki * n * (bi + 3 * Gi * o + u * (7 * Oi + 9 * Ti * o)) / g14(i),
        N11(m14(i) / ki)
    ];
}, Ii.invert = mi(p13), Yi.invert = function(n, t) {
    var r, e = t, o = 25;
    do {
        var u = e * e, a = u * u;
        e -= r = (e * (1.007226 + u * (.015085 + a * (.028874 * u - .044475 - .005916 * a))) - t) / (1.007226 + u * (.045255 + a * (.259866 * u - .311325 - .005916 * 11 * a)));
    }while (s20(r) > i17 && --o > 0)
    return [
        n / (.8707 + (u = e * e) * (u * (u * u * u * (.003971 - .001529 * u) - .013791) - .131979)),
        e
    ];
}, Di.invert = mi(N11), Zi.invert = mi(function(n) {
    return 2 * p13(n);
}), Ki.invert = function(n, t) {
    return [
        -t,
        2 * p13(d13(n)) - u13
    ];
};
function n16(n, r) {
    return n.parent === r.parent ? 1 : 2;
}
function r16(n, r) {
    return n + r.x;
}
function t13(n, r) {
    return Math.max(n, r.y);
}
function e15() {
    var e = n16, u = 1, i = 1, o = !1;
    function a(n) {
        var a, f = 0;
        n.eachAfter(function(n) {
            var u = n.children;
            u ? (n.x = function(n) {
                return n.reduce(r16, 0) / n.length;
            }(u), n.y = function(n) {
                return 1 + n.reduce(t13, 0);
            }(u)) : (n.x = a ? f += e(n, a) : 0, n.y = 0, a = n);
        });
        var c = function(n) {
            for(var r; r = n.children;)n = r[0];
            return n;
        }(n), h = function(n) {
            for(var r; r = n.children;)n = r[r.length - 1];
            return n;
        }(n), l = c.x - e(c, h) / 2, p = h.x + e(h, c) / 2;
        return n.eachAfter(o ? function(r) {
            r.x = (r.x - n.x) * u, r.y = (n.y - r.y) * i;
        } : function(r) {
            r.x = (r.x - l) / (p - l) * u, r.y = (1 - (n.y ? r.y / n.y : 1)) * i;
        });
    }
    return a.separation = function(n) {
        return arguments.length ? (e = n, a) : e;
    }, a.size = function(n) {
        return arguments.length ? (o = !1, u = +n[0], i = +n[1], a) : o ? null : [
            u,
            i
        ];
    }, a.nodeSize = function(n) {
        return arguments.length ? (o = !0, u = +n[0], i = +n[1], a) : o ? [
            u,
            i
        ] : null;
    }, a;
}
function u14(n) {
    var r = 0, t = n.children, e = t && t.length;
    if (e) for(; --e >= 0;)r += t[e].value;
    else r = 1;
    n.value = r;
}
function i18(n, r) {
    n instanceof Map ? (n = [
        void 0,
        n
    ], void 0 === r && (r = a14)) : void 0 === r && (r = o16);
    for(var t, e, u, i, f, l = new h19(n), p = [
        l
    ]; t = p.pop();)if ((u = r(t.data)) && (f = (u = Array.from(u)).length)) for(t.children = u, i = f - 1; i >= 0; --i)p.push(e = u[i] = new h19(u[i])), e.parent = t, e.depth = t.depth + 1;
    return l.eachBefore(c17);
}
function o16(n) {
    return n.children;
}
function a14(n) {
    return Array.isArray(n) ? n[1] : null;
}
function f15(n) {
    void 0 !== n.data.value && (n.value = n.data.value), n.data = n.data.data;
}
function c17(n) {
    var r = 0;
    do {
        n.height = r;
    }while ((n = n.parent) && n.height < ++r)
}
function h19(n) {
    this.data = n, this.depth = this.height = 0, this.parent = null;
}
function l15(n) {
    return null == n ? null : p14(n);
}
function p14(n) {
    if ("function" != typeof n) throw new Error;
    return n;
}
h19.prototype = i18.prototype = {
    constructor: h19,
    count: function() {
        return this.eachAfter(u14);
    },
    each: function(n, r) {
        let t = -1;
        for (const e of this)n.call(r, e, ++t, this);
        return this;
    },
    eachAfter: function(n, r) {
        for(var t, e, u, i = this, o = [
            i
        ], a = [], f = -1; i = o.pop();)if (a.push(i), t = i.children) for(e = 0, u = t.length; e < u; ++e)o.push(t[e]);
        for(; i = a.pop();)n.call(r, i, ++f, this);
        return this;
    },
    eachBefore: function(n, r) {
        for(var t, e, u = this, i = [
            u
        ], o = -1; u = i.pop();)if (n.call(r, u, ++o, this), t = u.children) for(e = t.length - 1; e >= 0; --e)i.push(t[e]);
        return this;
    },
    find: function(n, r) {
        let t = -1;
        for (const e of this)if (n.call(r, e, ++t, this)) return e;
    },
    sum: function(n) {
        return this.eachAfter(function(r) {
            for(var t = +n(r.data) || 0, e = r.children, u = e && e.length; --u >= 0;)t += e[u].value;
            r.value = t;
        });
    },
    sort: function(n) {
        return this.eachBefore(function(r) {
            r.children && r.children.sort(n);
        });
    },
    path: function(n) {
        for(var r = this, t = function(n, r) {
            if (n === r) return n;
            var t = n.ancestors(), e = r.ancestors(), u = null;
            n = t.pop(), r = e.pop();
            for(; n === r;)u = n, n = t.pop(), r = e.pop();
            return u;
        }(r, n), e = [
            r
        ]; r !== t;)r = r.parent, e.push(r);
        for(var u = e.length; n !== t;)e.splice(u, 0, n), n = n.parent;
        return e;
    },
    ancestors: function() {
        for(var n = this, r = [
            n
        ]; n = n.parent;)r.push(n);
        return r;
    },
    descendants: function() {
        return Array.from(this);
    },
    leaves: function() {
        var n = [];
        return this.eachBefore(function(r) {
            r.children || n.push(r);
        }), n;
    },
    links: function() {
        var n = this, r = [];
        return n.each(function(t) {
            t !== n && r.push({
                source: t.parent,
                target: t
            });
        }), r;
    },
    copy: function() {
        return i18(this).eachBefore(f15);
    },
    [Symbol.iterator]: function*() {
        var n, r, t, e, u = this, i = [
            u
        ];
        do {
            for(n = i.reverse(), i = []; u = n.pop();)if (yield u, r = u.children) for(t = 0, e = r.length; t < e; ++t)i.push(r[t]);
        }while (i.length)
    }
};
function D13(n, r, t, e, u) {
    for(var i, o = n.children, a = -1, f = o.length, c = n.value && (e - r) / n.value; ++a < f;)(i = o[a]).y0 = t, i.y1 = u, i.x0 = r, i.x1 = r += i.value * c;
}
var C10 = {
    depth: -1
}, F13 = {}, G13 = {};
function H13(n) {
    return n.id;
}
function J12(n) {
    return n.parentId;
}
function K13() {
    var n, r = H13, t = J12;
    function e(e) {
        var u, i, o, a, f, l, p, s, d = Array.from(e), v = r, x = t, y = new Map;
        if (null != n) {
            const r = d.map((r, t)=>(function(n) {
                    n = `${n}`;
                    let r = n.length;
                    Q10(n, r - 1) && !Q10(n, r - 2) && (n = n.slice(0, -1));
                    return "/" === n[0] ? n : `/${n}`;
                })(n(r, t, e))), t = r.map(P12), u = new Set(r).add("");
            for (const n of t)u.has(n) || (u.add(n), r.push(n), t.push(P12(n)), d.push(G13));
            v = (n, t)=>r[t], x = (n, r)=>t[r];
        }
        for(o = 0, u = d.length; o < u; ++o)i = d[o], l = d[o] = new h19(i), null != (p = v(i, o, e)) && (p += "") && (s = l.id = p, y.set(s, y.has(s) ? F13 : l)), null != (p = x(i, o, e)) && (p += "") && (l.parent = p);
        for(o = 0; o < u; ++o)if (p = (l = d[o]).parent) {
            if (!(f = y.get(p))) throw new Error("missing: " + p);
            if (f === F13) throw new Error("ambiguous: " + p);
            f.children ? f.children.push(l) : f.children = [
                l
            ], l.parent = f;
        } else {
            if (a) throw new Error("multiple roots");
            a = l;
        }
        if (!a) throw new Error("no root");
        if (null != n) {
            for(; a.data === G13 && 1 === a.children.length;)a = a.children[0], --u;
            for(let n = d.length - 1; n >= 0 && (l = d[n]).data === G13; --n)l.data = null;
        }
        if (a.parent = C10, a.eachBefore(function(n) {
            n.depth = n.parent.depth + 1, --u;
        }).eachBefore(c17), a.parent = null, u > 0) throw new Error("cycle");
        return a;
    }
    return e.id = function(n) {
        return arguments.length ? (r = l15(n), e) : r;
    }, e.parentId = function(n) {
        return arguments.length ? (t = l15(n), e) : t;
    }, e.path = function(r) {
        return arguments.length ? (n = l15(r), e) : n;
    }, e;
}
function P12(n) {
    let r = n.length;
    if (r < 2) return "";
    for(; --r > 1 && !Q10(n, r););
    return n.slice(0, r);
}
function Q10(n, r) {
    if ("/" === n[r]) {
        let t = 0;
        for(; r > 0 && "\\" === n[--r];)++t;
        if (!(1 & t)) return !0;
    }
    return !1;
}
function U9(n, r) {
    return n.parent === r.parent ? 1 : 2;
}
function V11(n) {
    var r = n.children;
    return r ? r[0] : n.t;
}
function W10(n) {
    var r = n.children;
    return r ? r[r.length - 1] : n.t;
}
function X12(n, r, t) {
    var e = t / (r.i - n.i);
    r.c -= e, r.s += t, n.c += e, r.z += t, r.m += t;
}
function Y12(n, r, t) {
    return n.a.parent === r.parent ? n.a : t;
}
function Z12(n, r) {
    this._ = n, this.parent = null, this.children = null, this.A = null, this.a = this, this.z = 0, this.m = 0, this.c = 0, this.s = 0, this.t = null, this.i = r;
}
function nn1() {
    var n = U9, r = 1, t = 1, e = null;
    function u(u) {
        var f = function(n) {
            for(var r, t, e, u, i, o = new Z12(n, 0), a = [
                o
            ]; r = a.pop();)if (e = r._.children) for(r.children = new Array(i = e.length), u = i - 1; u >= 0; --u)a.push(t = r.children[u] = new Z12(e[u], u)), t.parent = r;
            return (o.parent = new Z12(null, 0)).children = [
                o
            ], o;
        }(u);
        if (f.eachAfter(i), f.parent.m = -f.z, f.eachBefore(o), e) u.eachBefore(a);
        else {
            var c = u, h = u, l = u;
            u.eachBefore(function(n) {
                n.x < c.x && (c = n), n.x > h.x && (h = n), n.depth > l.depth && (l = n);
            });
            var p = c === h ? 1 : n(c, h) / 2, s = p - c.x, d = r / (h.x + p + s), v = t / (l.depth || 1);
            u.eachBefore(function(n) {
                n.x = (n.x + s) * d, n.y = n.depth * v;
            });
        }
        return u;
    }
    function i(r) {
        var t = r.children, e = r.parent.children, u = r.i ? e[r.i - 1] : null;
        if (t) {
            !function(n) {
                for(var r, t = 0, e = 0, u = n.children, i = u.length; --i >= 0;)(r = u[i]).z += t, r.m += t, t += r.s + (e += r.c);
            }(r);
            var i = (t[0].z + t[t.length - 1].z) / 2;
            u ? (r.z = u.z + n(r._, u._), r.m = r.z - i) : r.z = i;
        } else u && (r.z = u.z + n(r._, u._));
        r.parent.A = function(r, t, e) {
            if (t) {
                for(var u, i = r, o = r, a = t, f = i.parent.children[0], c = i.m, h = o.m, l = a.m, p = f.m; a = W10(a), i = V11(i), a && i;)f = V11(f), (o = W10(o)).a = r, (u = a.z + l - i.z - c + n(a._, i._)) > 0 && (X12(Y12(a, r, e), r, u), c += u, h += u), l += a.m, c += i.m, p += f.m, h += o.m;
                a && !W10(o) && (o.t = a, o.m += l - h), i && !V11(f) && (f.t = i, f.m += c - p, e = r);
            }
            return e;
        }(r, u, r.parent.A || e[0]);
    }
    function o(n) {
        n._.x = n.z + n.parent.m, n.m += n.parent.m;
    }
    function a(n) {
        n.x *= r, n.y = n.depth * t;
    }
    return u.separation = function(r) {
        return arguments.length ? (n = r, u) : n;
    }, u.size = function(n) {
        return arguments.length ? (e = !1, r = +n[0], t = +n[1], u) : e ? null : [
            r,
            t
        ];
    }, u.nodeSize = function(n) {
        return arguments.length ? (e = !0, r = +n[0], t = +n[1], u) : e ? [
            r,
            t
        ] : null;
    }, u;
}
function rn1(n, r, t, e, u) {
    for(var i, o = n.children, a = -1, f = o.length, c = n.value && (u - t) / n.value; ++a < f;)(i = o[a]).x0 = r, i.x1 = e, i.y0 = t, i.y1 = t += i.value * c;
}
Z12.prototype = Object.create(h19.prototype);
var tn1 = (1 + Math.sqrt(5)) / 2;
function en(n, r, t, e, u, i) {
    for(var o, a, f, c, h, l, p, s, d, v, x, y = [], g = r.children, m = 0, w = 0, _ = g.length, M = r.value; m < _;){
        f = u - t, c = i - e;
        do {
            h = g[w++].value;
        }while (!h && w < _)
        for(l = p = h, x = h * h * (v = Math.max(c / f, f / c) / (M * n)), d = Math.max(p / x, x / l); w < _; ++w){
            if (h += a = g[w].value, a < l && (l = a), a > p && (p = a), x = h * h * v, (s = Math.max(p / x, x / l)) > d) {
                h -= a;
                break;
            }
            d = s;
        }
        y.push(o = {
            value: h,
            dice: f < c,
            children: g.slice(m, w)
        }), o.dice ? D13(o, t, e, u, M ? e += c * h / M : i) : rn1(o, t, e, M ? t += f * h / M : u, i), M -= h, m = w;
    }
    return y;
}
(function n(r) {
    function t(n, t, e, u, i) {
        en(r, n, t, e, u, i);
    }
    return t.ratio = function(r) {
        return n((r = +r) > 1 ? r : 1);
    }, t;
})(tn1);
(function n(r) {
    function t(n, t, e, u, i) {
        if ((o = n._squarify) && o.ratio === r) for(var o, a, f, c, h, l = -1, p = o.length, s = n.value; ++l < p;){
            for(f = (a = o[l]).children, c = a.value = 0, h = f.length; c < h; ++c)a.value += f[c].value;
            a.dice ? D13(a, t, e, u, s ? e += (i - e) * a.value / s : i) : rn1(a, t, e, s ? t += (u - t) * a.value / s : u, i), s -= a.value;
        }
        else n._squarify = o = en(r, n, t, e, u, i), o.ratio = r;
    }
    return t.ratio = function(r) {
        return n((r = +r) > 1 ? r : 1);
    }, t;
})(tn1);
const t14 = Math.PI, i19 = 2 * t14, h20 = 1e-6, s21 = i19 - h20;
function _9(t) {
    this._ += t[0];
    for(let i = 1, h = t.length; i < h; ++i)this._ += arguments[i] + t[i];
}
class e16 {
    constructor(t){
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == t ? _9 : function(t) {
            let i = Math.floor(t);
            if (!(i >= 0)) throw new Error(`invalid digits: ${t}`);
            if (i > 15) return _9;
            const h = 10 ** i;
            return function(t) {
                this._ += t[0];
                for(let i = 1, s = t.length; i < s; ++i)this._ += Math.round(arguments[i] * h) / h + t[i];
            };
        }(t);
    }
    moveTo(t, i) {
        this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +i}`;
    }
    closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
    }
    lineTo(t, i) {
        this._append`L${this._x1 = +t},${this._y1 = +i}`;
    }
    quadraticCurveTo(t, i, h, s) {
        this._append`Q${+t},${+i},${this._x1 = +h},${this._y1 = +s}`;
    }
    bezierCurveTo(t, i, h, s, _, e) {
        this._append`C${+t},${+i},${+h},${+s},${this._x1 = +_},${this._y1 = +e}`;
    }
    arcTo(i, s, _, e, n) {
        if (i = +i, s = +s, _ = +_, e = +e, (n = +n) < 0) throw new Error(`negative radius: ${n}`);
        let $ = this._x1, a = this._y1, r = _ - i, o = e - s, p = $ - i, l = a - s, u = p * p + l * l;
        if (null === this._x1) this._append`M${this._x1 = i},${this._y1 = s}`;
        else if (u > 1e-6) if (Math.abs(l * r - o * p) > 1e-6 && n) {
            let x = _ - $, d = e - a, y = r * r + o * o, M = x * x + d * d, c = Math.sqrt(y), f = Math.sqrt(u), w = n * Math.tan((t14 - Math.acos((y + u - M) / (2 * c * f))) / 2), v = w / f, g = w / c;
            Math.abs(v - 1) > 1e-6 && this._append`L${i + v * p},${s + v * l}`, this._append`A${n},${n},0,0,${+(l * x > p * d)},${this._x1 = i + g * r},${this._y1 = s + g * o}`;
        } else this._append`L${this._x1 = i},${this._y1 = s}`;
        else ;
    }
    arc(_, e, n, $, a, r) {
        if (_ = +_, e = +e, r = !!r, (n = +n) < 0) throw new Error(`negative radius: ${n}`);
        let o = n * Math.cos($), p = n * Math.sin($), l = _ + o, u = e + p, x = 1 ^ r, d = r ? $ - a : a - $;
        null === this._x1 ? this._append`M${l},${u}` : (Math.abs(this._x1 - l) > 1e-6 || Math.abs(this._y1 - u) > 1e-6) && this._append`L${l},${u}`, n && (d < 0 && (d = d % i19 + i19), d > s21 ? this._append`A${n},${n},0,1,${x},${_ - o},${e - p}A${n},${n},0,1,${x},${this._x1 = l},${this._y1 = u}` : d > 1e-6 && this._append`A${n},${n},0,${+(d >= t14)},${x},${this._x1 = _ + n * Math.cos(a)},${this._y1 = e + n * Math.sin(a)}`);
    }
    rect(t, i, h, s) {
        this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +i}h${h = +h}v${+s}h${-h}Z`;
    }
    toString() {
        return this._;
    }
}
function n17() {
    return new e16;
}
function $16(t = 3) {
    return new e16(+t);
}
n17.prototype = e16.prototype;
var r17 = Math.random, n18 = function r(n) {
    function t(r, t) {
        return r = null == r ? 0 : +r, t = null == t ? 1 : +t, 1 === arguments.length ? (t = r, r = 0) : t -= r, function() {
            return n() * t + r;
        };
    }
    return t.source = r, t;
}(r17), t15 = function r(n) {
    function t(r, t) {
        return arguments.length < 2 && (t = r, r = 0), r = Math.floor(r), t = Math.floor(t) - r, function() {
            return Math.floor(n() * t + r);
        };
    }
    return t.source = r, t;
}(r17), o17 = function r(n) {
    function t(r, t) {
        var o, u;
        return r = null == r ? 0 : +r, t = null == t ? 1 : +t, function() {
            var a;
            if (null != o) a = o, o = null;
            else do {
                o = 2 * n() - 1, a = 2 * n() - 1, u = o * o + a * a;
            }while (!u || u > 1)
            return r + t * a * Math.sqrt(-2 * Math.log(u) / u);
        };
    }
    return t.source = r, t;
}(r17), u15 = function r(n) {
    var t = o17.source(n);
    function u() {
        var r = t.apply(this, arguments);
        return function() {
            return Math.exp(r());
        };
    }
    return u.source = r, u;
}(r17), a15 = function r(n) {
    function t(r) {
        return (r = +r) <= 0 ? ()=>0 : function() {
            for(var t = 0, o = r; o > 1; --o)t += n();
            return t + o * n();
        };
    }
    return t.source = r, t;
}(r17), e17 = function r(n) {
    var t = a15.source(n);
    function o(r) {
        if (0 == (r = +r)) return n;
        var o = t(r);
        return function() {
            return o() / r;
        };
    }
    return o.source = r, o;
}(r17), i20 = function r(n) {
    function t(r) {
        return function() {
            return -Math.log1p(-n()) / r;
        };
    }
    return t.source = r, t;
}(r17), c18 = function r(n) {
    function t(r) {
        if ((r = +r) < 0) throw new RangeError("invalid alpha");
        return r = 1 / -r, function() {
            return Math.pow(1 - n(), r);
        };
    }
    return t.source = r, t;
}(r17), f16 = function r(n) {
    function t(r) {
        if ((r = +r) < 0 || r > 1) throw new RangeError("invalid p");
        return function() {
            return Math.floor(n() + r);
        };
    }
    return t.source = r, t;
}(r17), l16 = function r(n) {
    function t(r) {
        if ((r = +r) < 0 || r > 1) throw new RangeError("invalid p");
        return 0 === r ? ()=>1 / 0 : 1 === r ? ()=>1 : (r = Math.log1p(-r), function() {
            return 1 + Math.floor(Math.log1p(-n()) / r);
        });
    }
    return t.source = r, t;
}(r17), s22 = function r(n) {
    var t = o17.source(n)();
    function u(r, o) {
        if ((r = +r) < 0) throw new RangeError("invalid k");
        if (0 === r) return ()=>0;
        if (o = null == o ? 1 : +o, 1 === r) return ()=>-Math.log1p(-n()) * o;
        var u = (r < 1 ? r + 1 : r) - 1 / 3, a = 1 / (3 * Math.sqrt(u)), e = r < 1 ? ()=>Math.pow(n(), 1 / r) : ()=>1;
        return function() {
            do {
                do {
                    var r = t(), i = 1 + a * r;
                }while (i <= 0)
                i *= i * i;
                var c = 1 - n();
            }while (c >= 1 - .0331 * r * r * r * r && Math.log(c) >= .5 * r * r + u * (1 - i + Math.log(i)))
            return u * i * e() * o;
        };
    }
    return u.source = r, u;
}(r17), h21 = function r(n) {
    var t = s22.source(n);
    function o(r, n) {
        var o = t(r), u = t(n);
        return function() {
            var r = o();
            return 0 === r ? 0 : r / (r + u());
        };
    }
    return o.source = r, o;
}(r17), M14 = function r(n) {
    var t = l16.source(n), o = h21.source(n);
    function u(r, n) {
        return r = +r, (n = +n) >= 1 ? ()=>r : n <= 0 ? ()=>0 : function() {
            for(var u = 0, a = r, e = n; a * e > 16 && a * (1 - e) > 16;){
                var i = Math.floor((a + 1) * e), c = o(i, a - i + 1)();
                c <= e ? (u += i, a -= i, e = (e - c) / (1 - c)) : (a = i - 1, e /= c);
            }
            for(var f = e < .5, l = t(f ? e : 1 - e), s = l(), h = 0; s <= a; ++h)s += l();
            return u + (f ? h : a - h);
        };
    }
    return u.source = r, u;
}(r17), v16 = function r(n) {
    function t(r, t, o) {
        var u;
        return 0 == (r = +r) ? u = (r)=>-Math.log(r) : (r = 1 / r, u = (n)=>Math.pow(n, r)), t = null == t ? 0 : +t, o = null == o ? 1 : +o, function() {
            return t + o * u(-Math.log1p(-n()));
        };
    }
    return t.source = r, t;
}(r17), d14 = function r(n) {
    function t(r, t) {
        return r = null == r ? 0 : +r, t = null == t ? 1 : +t, function() {
            return r + t * Math.tan(Math.PI * n());
        };
    }
    return t.source = r, t;
}(r17), m15 = function r(n) {
    function t(r, t) {
        return r = null == r ? 0 : +r, t = null == t ? 1 : +t, function() {
            var o = n();
            return r + t * Math.log(o / (1 - o));
        };
    }
    return t.source = r, t;
}(r17), g15 = function r(n) {
    var t = s22.source(n), o = M14.source(n);
    function u(r) {
        return function() {
            for(var u = 0, a = r; a > 16;){
                var e = Math.floor(.875 * a), i = t(e)();
                if (i > a) return u + o(e - 1, a / i)();
                u += e, a -= i;
            }
            for(var c = -Math.log1p(-n()), f = 0; c <= a; ++f)c -= Math.log1p(-n());
            return u + f;
        };
    }
    return u.source = r, u;
}(r17);
const p15 = 1 / 4294967296;
function w15(r = Math.random()) {
    let n = 0 | (0 <= r && r < 1 ? r / p15 : Math.abs(r));
    return ()=>(n = 1664525 * n + 1013904223 | 0, p15 * (n >>> 0));
}
function r18(t, n) {
    return null == t || null == n ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function o18(t) {
    let n = t, o = t, e = t;
    function f(t, n, r = 0, f1 = t.length) {
        if (r < f1) {
            if (0 !== o(n, n)) return f1;
            do {
                const o = r + f1 >>> 1;
                e(t[o], n) < 0 ? r = o + 1 : f1 = o;
            }while (r < f1)
        }
        return r;
    }
    return 1 === t.length && (n = (n, r)=>t(n) - r, o = r18, e = (n, o)=>r18(t(n), o)), {
        left: f,
        center: function(t, r, o = 0, e = t.length) {
            const u = f(t, r, o, e - 1);
            return u > o && n(t[u - 1], r) > -n(t[u], r) ? u - 1 : u;
        },
        right: function(t, n, r = 0, f = t.length) {
            if (r < f) {
                if (0 !== o(n, n)) return f;
                do {
                    const o = r + f >>> 1;
                    e(t[o], n) <= 0 ? r = o + 1 : f = o;
                }while (r < f)
            }
            return r;
        }
    };
}
function e18(t) {
    return null === t ? NaN : +t;
}
const f17 = o18(r18), u16 = f17.right, i21 = f17.left, l17 = o18(e18).center;
Array.prototype.slice;
var G14 = Math.sqrt(50), H14 = Math.sqrt(10), J13 = Math.sqrt(2);
function K14(t, n, r) {
    var o, e, f, u, i = -1;
    if (r = +r, (t = +t) === (n = +n) && r > 0) return [
        t
    ];
    if ((o = n < t) && (e = t, t = n, n = e), 0 === (u = P13(t, n, r)) || !isFinite(u)) return [];
    if (u > 0) {
        let r = Math.round(t / u), o = Math.round(n / u);
        for(r * u < t && ++r, o * u > n && --o, f = new Array(e = o - r + 1); ++i < e;)f[i] = (r + i) * u;
    } else {
        u = -u;
        let r = Math.round(t * u), o = Math.round(n * u);
        for(r / u < t && ++r, o / u > n && --o, f = new Array(e = o - r + 1); ++i < e;)f[i] = (r + i) / u;
    }
    return o && f.reverse(), f;
}
function P13(t, n, r) {
    var o = (n - t) / Math.max(0, r), e = Math.floor(Math.log(o) / Math.LN10), f = o / Math.pow(10, e);
    return e >= 0 ? (f >= G14 ? 10 : f >= H14 ? 5 : f >= J13 ? 2 : 1) * Math.pow(10, e) : -Math.pow(10, -e) / (f >= G14 ? 10 : f >= H14 ? 5 : f >= J13 ? 2 : 1);
}
function Q11(t, n, r) {
    var o = Math.abs(n - t) / Math.max(0, r), e = Math.pow(10, Math.floor(Math.log(o) / Math.LN10)), f = o / e;
    return f >= G14 ? e *= 10 : f >= H14 ? e *= 5 : f >= J13 && (e *= 2), n < t ? -e : e;
}
function nt6(t, n, r = e18) {
    if (o = t.length) {
        if ((n = +n) <= 0 || o < 2) return +r(t[0], 0, t);
        if (n >= 1) return +r(t[o - 1], o - 1, t);
        var o, f = (o - 1) * n, u = Math.floor(f), i = +r(t[u], u, t);
        return i + (+r(t[u + 1], u + 1, t) - i) * (f - u);
    }
}
function ht6(t, n, r) {
    t = +t, n = +n, r = (e = arguments.length) < 2 ? (n = t, t = 0, 1) : e < 3 ? 1 : +r;
    for(var o = -1, e = 0 | Math.max(0, Math.ceil((n - t) / r)), f = new Array(e); ++o < e;)f[o] = t + o * r;
    return f;
}
wt2(Math.random);
function wt2(t) {
    return function(n, r = 0, o = n.length) {
        let e = o - (r = +r);
        for(; e;){
            const o = t() * e-- | 0, f = n[e + r];
            n[e + r] = n[o + r], n[o + r] = f;
        }
        return n;
    };
}
function t16(t, i) {
    if ((n = (t = i ? t.toExponential(i - 1) : t.toExponential()).indexOf("e")) < 0) return null;
    var n, r = t.slice(0, n);
    return [
        r.length > 1 ? r[0] + r.slice(2) : r,
        +t.slice(n + 1)
    ];
}
function i22(i) {
    return (i = t16(Math.abs(i))) ? i[1] : NaN;
}
var n19, r19 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function e19(t) {
    if (!(i = r19.exec(t))) throw new Error("invalid format: " + t);
    var i;
    return new o19({
        fill: i[1],
        align: i[2],
        sign: i[3],
        symbol: i[4],
        zero: i[5],
        width: i[6],
        comma: i[7],
        precision: i[8] && i[8].slice(1),
        trim: i[9],
        type: i[10]
    });
}
function o19(t) {
    this.fill = void 0 === t.fill ? " " : t.fill + "", this.align = void 0 === t.align ? ">" : t.align + "", this.sign = void 0 === t.sign ? "-" : t.sign + "", this.symbol = void 0 === t.symbol ? "" : t.symbol + "", this.zero = !!t.zero, this.width = void 0 === t.width ? void 0 : +t.width, this.comma = !!t.comma, this.precision = void 0 === t.precision ? void 0 : +t.precision, this.trim = !!t.trim, this.type = void 0 === t.type ? "" : t.type + "";
}
function a16(i, n) {
    var r = t16(i, n);
    if (!r) return i + "";
    var e = r[0], o = r[1];
    return o < 0 ? "0." + new Array(-o).join("0") + e : e.length > o + 1 ? e.slice(0, o + 1) + "." + e.slice(o + 1) : e + new Array(o - e.length + 2).join("0");
}
e19.prototype = o19.prototype, o19.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type;
};
var s23 = {
    "%": (t, i)=>(100 * t).toFixed(i),
    b: (t)=>Math.round(t).toString(2),
    c: (t)=>t + "",
    d: function(t) {
        return Math.abs(t = Math.round(t)) >= 1e21 ? t.toLocaleString("en").replace(/,/g, "") : t.toString(10);
    },
    e: (t, i)=>t.toExponential(i),
    f: (t, i)=>t.toFixed(i),
    g: (t, i)=>t.toPrecision(i),
    o: (t)=>Math.round(t).toString(8),
    p: (t, i)=>a16(100 * t, i),
    r: a16,
    s: function(i, r) {
        var e = t16(i, r);
        if (!e) return i + "";
        var o = e[0], a = e[1], s = a - (n19 = 3 * Math.max(-8, Math.min(8, Math.floor(a / 3)))) + 1, h = o.length;
        return s === h ? o : s > h ? o + new Array(s - h + 1).join("0") : s > 0 ? o.slice(0, s) + "." + o.slice(s) : "0." + new Array(1 - s).join("0") + t16(i, Math.max(0, r + s - 1))[0];
    },
    X: (t)=>Math.round(t).toString(16).toUpperCase(),
    x: (t)=>Math.round(t).toString(16)
};
function h22(t) {
    return t;
}
var c19, l18, u17, f18 = Array.prototype.map, m16 = [
    "y",
    "z",
    "a",
    "f",
    "p",
    "n",
    "µ",
    "m",
    "",
    "k",
    "M",
    "G",
    "T",
    "P",
    "E",
    "Z",
    "Y"
];
function d15(t) {
    var r, o, a = void 0 === t.grouping || void 0 === t.thousands ? h22 : (r = f18.call(t.grouping, Number), o = t.thousands + "", function(t, i) {
        for(var n = t.length, e = [], a = 0, s = r[0], h = 0; n > 0 && s > 0 && (h + s + 1 > i && (s = Math.max(1, i - h)), e.push(t.substring(n -= s, n + s)), !((h += s + 1) > i));)s = r[a = (a + 1) % r.length];
        return e.reverse().join(o);
    }), c = void 0 === t.currency ? "" : t.currency[0] + "", l = void 0 === t.currency ? "" : t.currency[1] + "", u = void 0 === t.decimal ? "." : t.decimal + "", d = void 0 === t.numerals ? h22 : function(t) {
        return function(i) {
            return i.replace(/[0-9]/g, function(i) {
                return t[+i];
            });
        };
    }(f18.call(t.numerals, String)), g = void 0 === t.percent ? "%" : t.percent + "", p = void 0 === t.minus ? "−" : t.minus + "", v = void 0 === t.nan ? "NaN" : t.nan + "";
    function M(t) {
        var i = (t = e19(t)).fill, r = t.align, o = t.sign, h = t.symbol, f = t.zero, M = t.width, y = t.comma, x = t.precision, b = t.trim, w = t.type;
        "n" === w ? (y = !0, w = "g") : s23[w] || (void 0 === x && (x = 12), b = !0, w = "g"), (f || "0" === i && "=" === r) && (f = !0, i = "0", r = "=");
        var S = "$" === h ? c : "#" === h && /[boxX]/.test(w) ? "0" + w.toLowerCase() : "", k = "$" === h ? l : /[%p]/.test(w) ? g : "", z = s23[w], A = /[defgprs%]/.test(w);
        function N(t) {
            var e, s, h, c = S, l = k;
            if ("c" === w) l = z(t) + l, t = "";
            else {
                var g = (t = +t) < 0 || 1 / t < 0;
                if (t = isNaN(t) ? v : z(Math.abs(t), x), b && (t = function(t) {
                    t: for(var i, n = t.length, r = 1, e = -1; r < n; ++r)switch(t[r]){
                        case ".":
                            e = i = r;
                            break;
                        case "0":
                            0 === e && (e = r), i = r;
                            break;
                        default:
                            if (!+t[r]) break t;
                            e > 0 && (e = 0);
                    }
                    return e > 0 ? t.slice(0, e) + t.slice(i + 1) : t;
                }(t)), g && 0 == +t && "+" !== o && (g = !1), c = (g ? "(" === o ? o : p : "-" === o || "(" === o ? "" : o) + c, l = ("s" === w ? m16[8 + n19 / 3] : "") + l + (g && "(" === o ? ")" : ""), A) {
                    for(e = -1, s = t.length; ++e < s;)if (48 > (h = t.charCodeAt(e)) || h > 57) {
                        l = (46 === h ? u + t.slice(e + 1) : t.slice(e)) + l, t = t.slice(0, e);
                        break;
                    }
                }
            }
            y && !f && (t = a(t, 1 / 0));
            var N = c.length + t.length + l.length, j = N < M ? new Array(M - N + 1).join(i) : "";
            switch(y && f && (t = a(j + t, j.length ? M - l.length : 1 / 0), j = ""), r){
                case "<":
                    t = c + t + l + j;
                    break;
                case "=":
                    t = c + j + t + l;
                    break;
                case "^":
                    t = j.slice(0, N = j.length >> 1) + c + t + l + j.slice(N);
                    break;
                default:
                    t = j + c + t + l;
            }
            return d(t);
        }
        return x = void 0 === x ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, x)) : Math.max(0, Math.min(20, x)), N.toString = function() {
            return t + "";
        }, N;
    }
    return {
        format: M,
        formatPrefix: function(t, n) {
            var r = M(((t = e19(t)).type = "f", t)), o = 3 * Math.max(-8, Math.min(8, Math.floor(i22(n) / 3))), a = Math.pow(10, -o), s = m16[8 + o / 3];
            return function(t) {
                return r(a * t) + s;
            };
        }
    };
}
function g16(t) {
    return c19 = d15(t), l18 = c19.format, u17 = c19.formatPrefix, c19;
}
function p16(t) {
    return Math.max(0, -i22(Math.abs(t)));
}
function v17(t, n) {
    return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(i22(n) / 3))) - i22(Math.abs(t)));
}
function M15(t, n) {
    return t = Math.abs(t), n = Math.abs(n) - t, Math.max(0, i22(n) - i22(t)) + 1;
}
g16({
    thousands: ",",
    grouping: [
        3
    ],
    currency: [
        "$",
        ""
    ]
});
function n20(t, n) {
    return null == t || null == n ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function r20(t) {
    let r = t, o = t;
    function e(t, n, r, e) {
        for(null == r && (r = 0), null == e && (e = t.length); r < e;){
            const f = r + e >>> 1;
            o(t[f], n) < 0 ? r = f + 1 : e = f;
        }
        return r;
    }
    return 1 === t.length && (r = (n, r)=>t(n) - r, o = function(t) {
        return (r, o)=>n20(t(r), o);
    }(t)), {
        left: e,
        center: function(t, n, o, f) {
            null == o && (o = 0), null == f && (f = t.length);
            const u = e(t, n, o, f - 1);
            return u > o && r(t[u - 1], n) > -r(t[u], n) ? u - 1 : u;
        },
        right: function(t, n, r, e) {
            for(null == r && (r = 0), null == e && (e = t.length); r < e;){
                const f = r + e >>> 1;
                o(t[f], n) > 0 ? e = f : r = f + 1;
            }
            return r;
        }
    };
}
function o20(t) {
    return null === t ? NaN : +t;
}
const e20 = r20(n20), f19 = e20.right, u18 = e20.left, i23 = r20(o20).center;
Array.prototype.slice;
var z12 = Math.sqrt(50), B10 = Math.sqrt(10), C11 = Math.sqrt(2);
function J14(t, n, r) {
    var o = Math.abs(n - t) / Math.max(0, r), e = Math.pow(10, Math.floor(Math.log(o) / Math.LN10)), f = o / e;
    return f >= z12 ? e *= 10 : f >= B10 ? e *= 5 : f >= C11 && (e *= 2), n < t ? -e : e;
}
vt4(Math.random);
function vt4(t) {
    return function(n, r = 0, o = n.length) {
        let e = o - (r = +r);
        for(; e;){
            const o = t() * e-- | 0, f = n[e + r];
            n[e + r] = n[o + r], n[o + r] = f;
        }
        return n;
    };
}
var n21 = new Date, r21 = new Date;
function u19(e, t, i, o) {
    function a(t) {
        return e(t = 0 === arguments.length ? new Date : new Date(+t)), t;
    }
    return a.floor = function(t) {
        return e(t = new Date(+t)), t;
    }, a.ceil = function(n) {
        return e(n = new Date(n - 1)), t(n, 1), e(n), n;
    }, a.round = function(e) {
        var t = a(e), n = a.ceil(e);
        return e - t < n - e ? t : n;
    }, a.offset = function(e, n) {
        return t(e = new Date(+e), null == n ? 1 : Math.floor(n)), e;
    }, a.range = function(n, r, u) {
        var i, o = [];
        if (n = a.ceil(n), u = null == u ? 1 : Math.floor(u), !(n < r && u > 0)) return o;
        do {
            o.push(i = new Date(+n)), t(n, u), e(n);
        }while (i < n && n < r)
        return o;
    }, a.filter = function(n) {
        return u19(function(t) {
            if (t >= t) for(; e(t), !n(t);)t.setTime(t - 1);
        }, function(e, r) {
            if (e >= e) if (r < 0) for(; ++r <= 0;)for(; t(e, -1), !n(e););
            else for(; --r >= 0;)for(; t(e, 1), !n(e););
        });
    }, i && (a.count = function(t, u) {
        return n21.setTime(+t), r21.setTime(+u), e(n21), e(r21), Math.floor(i(n21, r21));
    }, a.every = function(e) {
        return e = Math.floor(e), isFinite(e) && e > 0 ? e > 1 ? a.filter(o ? function(t) {
            return o(t) % e == 0;
        } : function(t) {
            return a.count(0, t) % e == 0;
        }) : a : null;
    }), a;
}
var i24 = u19(function() {}, function(e, t) {
    e.setTime(+e + t);
}, function(e, t) {
    return t - e;
});
i24.every = function(e) {
    return e = Math.floor(e), isFinite(e) && e > 0 ? e > 1 ? u19(function(t) {
        t.setTime(Math.floor(t / e) * e);
    }, function(t, n) {
        t.setTime(+t + n * e);
    }, function(t, n) {
        return (n - t) / e;
    }) : i24 : null;
};
i24.range;
var m17 = u19(function(e) {
    e.setTime(e - e.getMilliseconds());
}, function(e, t) {
    e.setTime(+e + t * 1e3);
}, function(e, t) {
    return (t - e) / 1e3;
}, function(e) {
    return e.getUTCSeconds();
}), M16 = m17.range, C12 = u19(function(e) {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * 1e3);
}, function(e, t) {
    e.setTime(+e + t * 6e4);
}, function(e, t) {
    return (t - e) / 6e4;
}, function(e) {
    return e.getMinutes();
}), U10 = C12.range, d16 = u19(function(e) {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * 1e3 - e.getMinutes() * 6e4);
}, function(e, t) {
    e.setTime(+e + t * 36e5);
}, function(e, t) {
    return (t - e) / 36e5;
}, function(e) {
    return e.getHours();
}), h23 = d16.range, D14 = u19((e)=>e.setHours(0, 0, 0, 0), (e, t)=>e.setDate(e.getDate() + t), (e, t)=>(t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5, (e)=>e.getDate() - 1), F14 = D14.range;
function y16(e) {
    return u19(function(t) {
        t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
    }, function(e, t) {
        e.setDate(e.getDate() + 7 * t);
    }, function(e, t) {
        return (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 6048e5;
    });
}
var Y13 = y16(0), v18 = y16(1), H15 = y16(2), S10 = y16(3), w16 = y16(4), p17 = y16(5), W11 = y16(6), k10 = Y13.range, z13 = v18.range, O11 = H15.range, x13 = S10.range, b15 = w16.range, I11 = p17.range, j12 = W11.range, q14 = u19(function(e) {
    e.setDate(1), e.setHours(0, 0, 0, 0);
}, function(e, t) {
    e.setMonth(e.getMonth() + t);
}, function(e, t) {
    return t.getMonth() - e.getMonth() + 12 * (t.getFullYear() - e.getFullYear());
}, function(e) {
    return e.getMonth();
}), A14 = q14.range, B11 = u19(function(e) {
    e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, function(e, t) {
    e.setFullYear(e.getFullYear() + t);
}, function(e, t) {
    return t.getFullYear() - e.getFullYear();
}, function(e) {
    return e.getFullYear();
});
B11.every = function(e) {
    return isFinite(e = Math.floor(e)) && e > 0 ? u19(function(t) {
        t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
    }, function(t, n) {
        t.setFullYear(t.getFullYear() + n * e);
    }) : null;
};
var E11 = B11.range, G15 = u19(function(e) {
    e.setUTCSeconds(0, 0);
}, function(e, t) {
    e.setTime(+e + t * 6e4);
}, function(e, t) {
    return (t - e) / 6e4;
}, function(e) {
    return e.getUTCMinutes();
}), J15 = G15.range, K15 = u19(function(e) {
    e.setUTCMinutes(0, 0, 0);
}, function(e, t) {
    e.setTime(+e + t * 36e5);
}, function(e, t) {
    return (t - e) / 36e5;
}, function(e) {
    return e.getUTCHours();
}), L13 = K15.range, N12 = u19(function(e) {
    e.setUTCHours(0, 0, 0, 0);
}, function(e, t) {
    e.setUTCDate(e.getUTCDate() + t);
}, function(e, t) {
    return (t - e) / 864e5;
}, function(e) {
    return e.getUTCDate() - 1;
}), P14 = N12.range;
function Q12(e) {
    return u19(function(t) {
        t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
    }, function(e, t) {
        e.setUTCDate(e.getUTCDate() + 7 * t);
    }, function(e, t) {
        return (t - e) / 6048e5;
    });
}
var R12 = Q12(0), V12 = Q12(1), X13 = Q12(2), Z13 = Q12(3), $17 = Q12(4), _10 = Q12(5), ee3 = Q12(6), te4 = R12.range, ne4 = V12.range, re4 = X13.range, ue4 = Z13.range, ie4 = $17.range, oe5 = _10.range, ae5 = ee3.range, se4 = u19(function(e) {
    e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, function(e, t) {
    e.setUTCMonth(e.getUTCMonth() + t);
}, function(e, t) {
    return t.getUTCMonth() - e.getUTCMonth() + 12 * (t.getUTCFullYear() - e.getUTCFullYear());
}, function(e) {
    return e.getUTCMonth();
}), fe4 = se4.range, ce4 = u19(function(e) {
    e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, function(e, t) {
    e.setUTCFullYear(e.getUTCFullYear() + t);
}, function(e, t) {
    return t.getUTCFullYear() - e.getUTCFullYear();
}, function(e) {
    return e.getUTCFullYear();
});
ce4.every = function(e) {
    return isFinite(e = Math.floor(e)) && e > 0 ? u19(function(t) {
        t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
    }, function(t, n) {
        t.setUTCFullYear(t.getUTCFullYear() + n * e);
    }) : null;
};
ce4.range;
function ge4(n, r, u, o, M, C) {
    const U = [
        [
            m17,
            1,
            1e3
        ],
        [
            m17,
            5,
            5e3
        ],
        [
            m17,
            15,
            15e3
        ],
        [
            m17,
            30,
            3e4
        ],
        [
            C,
            1,
            6e4
        ],
        [
            C,
            5,
            3e5
        ],
        [
            C,
            15,
            9e5
        ],
        [
            C,
            30,
            18e5
        ],
        [
            M,
            1,
            36e5
        ],
        [
            M,
            3,
            108e5
        ],
        [
            M,
            6,
            216e5
        ],
        [
            M,
            12,
            432e5
        ],
        [
            o,
            1,
            864e5
        ],
        [
            o,
            2,
            1728e5
        ],
        [
            u,
            1,
            6048e5
        ],
        [
            r,
            1,
            2592e6
        ],
        [
            r,
            3,
            7776e6
        ],
        [
            n,
            1,
            31536e6
        ]
    ];
    function d(r, u, o) {
        const a = Math.abs(u - r) / o, s = r20(([, , e])=>e).right(U, a);
        if (s === U.length) return n.every(J14(r / 31536e6, u / 31536e6, o));
        if (0 === s) return i24.every(Math.max(J14(r, u, o), 1));
        const [f, c] = U[a / U[s - 1][2] < U[s][2] / a ? s - 1 : s];
        return f.every(c);
    }
    return [
        function(e, t, n) {
            const r = t < e;
            r && ([e, t] = [
                t,
                e
            ]);
            const u = n && "function" == typeof n.range ? n : d(e, t, n), i = u ? u.range(e, +t + 1) : [];
            return r ? i.reverse() : i;
        },
        d
    ];
}
const [Te2, me4] = ge4(ce4, se4, R12, N12, K15, G15), [Me3, Ce2] = ge4(B11, q14, Y13, D14, d16, C12);
function l19(n) {
    if (0 <= n.y && n.y < 100) {
        var t = new Date(-1, n.m, n.d, n.H, n.M, n.S, n.L);
        return t.setFullYear(n.y), t;
    }
    return new Date(n.y, n.m, n.d, n.H, n.M, n.S, n.L);
}
function g17(n) {
    if (0 <= n.y && n.y < 100) {
        var t = new Date(Date.UTC(-1, n.m, n.d, n.H, n.M, n.S, n.L));
        return t.setUTCFullYear(n.y), t;
    }
    return new Date(Date.UTC(n.y, n.m, n.d, n.H, n.M, n.S, n.L));
}
function s24(n, t, e) {
    return {
        y: n,
        m: t,
        d: e,
        H: 0,
        M: 0,
        S: 0,
        L: 0
    };
}
function h24(t) {
    var e = t.dateTime, r = t.date, o = t.time, c = t.periods, a = t.days, h = t.shortDays, y = t.months, v = t.shortMonths, d = p18(c), m = S11(c), D = p18(a), M = S11(a), T = p18(h), U = S11(h), x = p18(y), w = S11(y), un = p18(v), pn = S11(v), qn = {
        a: function(n) {
            return h[n.getDay()];
        },
        A: function(n) {
            return a[n.getDay()];
        },
        b: function(n) {
            return v[n.getMonth()];
        },
        B: function(n) {
            return y[n.getMonth()];
        },
        c: null,
        d: $18,
        e: $18,
        f: k11,
        g: ln1,
        G: sn1,
        H: z14,
        I: E12,
        j: R13,
        L: _11,
        m: K16,
        M: nn2,
        p: function(n) {
            return c[+(n.getHours() >= 12)];
        },
        q: function(n) {
            return 1 + ~~(n.getMonth() / 3);
        },
        Q: Vn1,
        s: jn1,
        S: tn2,
        u: en1,
        U: rn2,
        V: on1,
        w: cn1,
        W: an1,
        x: null,
        X: null,
        y: fn1,
        Y: gn1,
        Z: hn1,
        "%": bn1
    }, In = {
        a: function(n) {
            return h[n.getUTCDay()];
        },
        A: function(n) {
            return a[n.getUTCDay()];
        },
        b: function(n) {
            return v[n.getUTCMonth()];
        },
        B: function(n) {
            return y[n.getUTCMonth()];
        },
        c: null,
        d: yn1,
        e: yn1,
        f: Cn1,
        g: Yn1,
        G: Zn1,
        H: vn1,
        I: dn1,
        j: mn1,
        L: Dn1,
        m: Mn1,
        M: Tn,
        p: function(n) {
            return c[+(n.getUTCHours() >= 12)];
        },
        q: function(n) {
            return 1 + ~~(n.getUTCMonth() / 3);
        },
        Q: Vn1,
        s: jn1,
        S: Un1,
        u: xn1,
        U: wn1,
        V: Sn1,
        w: Fn1,
        W: Ln1,
        x: null,
        X: null,
        y: Hn1,
        Y: An1,
        Z: Wn1,
        "%": bn1
    }, Jn = {
        a: function(n, t, e) {
            var r = T.exec(t.slice(e));
            return r ? (n.w = U.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        A: function(n, t, e) {
            var r = D.exec(t.slice(e));
            return r ? (n.w = M.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        b: function(n, t, e) {
            var r = un.exec(t.slice(e));
            return r ? (n.m = pn.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        B: function(n, t, e) {
            var r = x.exec(t.slice(e));
            return r ? (n.m = w.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        c: function(n, t, r) {
            return On(n, e, t, r);
        },
        d: q15,
        e: q15,
        f: N13,
        g: W12,
        G: Z14,
        H: J16,
        I: J16,
        j: I12,
        L: O12,
        m: j13,
        M: Q13,
        p: function(n, t, e) {
            var r = d.exec(t.slice(e));
            return r ? (n.p = m.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        q: V13,
        Q: B12,
        s: G16,
        S: X14,
        u: L14,
        U: H16,
        V: Y14,
        w: F15,
        W: A15,
        x: function(n, t, e) {
            return On(n, r, t, e);
        },
        X: function(n, t, e) {
            return On(n, o, t, e);
        },
        y: W12,
        Y: Z14,
        Z: b16,
        "%": P15
    };
    function Qn(n, t) {
        return function(e) {
            var r, u, i, o = [], c = -1, a = 0, f = n.length;
            for(e instanceof Date || (e = new Date(+e)); ++c < f;)37 === n.charCodeAt(c) && (o.push(n.slice(a, c)), null != (u = C13[r = n.charAt(++c)]) ? r = n.charAt(++c) : u = "e" === r ? " " : "0", (i = t[r]) && (r = i(e, u)), o.push(r), a = c + 1);
            return o.push(n.slice(a, c)), o.join("");
        };
    }
    function Xn(t, e) {
        return function(r) {
            var o, c, a = s24(1900, void 0, 1);
            if (On(a, t, r += "", 0) != r.length) return null;
            if ("Q" in a) return new Date(a.Q);
            if ("s" in a) return new Date(1e3 * a.s + ("L" in a ? a.L : 0));
            if (e && !("Z" in a) && (a.Z = 0), "p" in a && (a.H = a.H % 12 + 12 * a.p), void 0 === a.m && (a.m = "q" in a ? a.q : 0), "V" in a) {
                if (a.V < 1 || a.V > 53) return null;
                "w" in a || (a.w = 1), "Z" in a ? (c = (o = g17(s24(a.y, 0, 1))).getUTCDay(), o = c > 4 || 0 === c ? V12.ceil(o) : V12(o), o = N12.offset(o, 7 * (a.V - 1)), a.y = o.getUTCFullYear(), a.m = o.getUTCMonth(), a.d = o.getUTCDate() + (a.w + 6) % 7) : (c = (o = l19(s24(a.y, 0, 1))).getDay(), o = c > 4 || 0 === c ? v18.ceil(o) : v18(o), o = D14.offset(o, 7 * (a.V - 1)), a.y = o.getFullYear(), a.m = o.getMonth(), a.d = o.getDate() + (a.w + 6) % 7);
            } else ("W" in a || "U" in a) && ("w" in a || (a.w = "u" in a ? a.u % 7 : "W" in a ? 1 : 0), c = "Z" in a ? g17(s24(a.y, 0, 1)).getUTCDay() : l19(s24(a.y, 0, 1)).getDay(), a.m = 0, a.d = "W" in a ? (a.w + 6) % 7 + 7 * a.W - (c + 5) % 7 : a.w + 7 * a.U - (c + 6) % 7);
            return "Z" in a ? (a.H += a.Z / 100 | 0, a.M += a.Z % 100, g17(a)) : l19(a);
        };
    }
    function On(n, t, e, r) {
        for(var u, i, o = 0, c = t.length, a = e.length; o < c;){
            if (r >= a) return -1;
            if (37 === (u = t.charCodeAt(o++))) {
                if (u = t.charAt(o++), !(i = Jn[u in C13 ? t.charAt(o++) : u]) || (r = i(n, e, r)) < 0) return -1;
            } else if (u != e.charCodeAt(r++)) return -1;
        }
        return r;
    }
    return qn.x = Qn(r, qn), qn.X = Qn(o, qn), qn.c = Qn(e, qn), In.x = Qn(r, In), In.X = Qn(o, In), In.c = Qn(e, In), {
        format: function(n) {
            var t = Qn(n += "", qn);
            return t.toString = function() {
                return n;
            }, t;
        },
        parse: function(n) {
            var t = Xn(n += "", !1);
            return t.toString = function() {
                return n;
            }, t;
        },
        utcFormat: function(n) {
            var t = Qn(n += "", In);
            return t.toString = function() {
                return n;
            }, t;
        },
        utcParse: function(n) {
            var t = Xn(n += "", !0);
            return t.toString = function() {
                return n;
            }, t;
        }
    };
}
var y17, v19, d17, m18, D15, C13 = {
    "-": "",
    _: " ",
    0: "0"
}, M17 = /^\s*\d+/, T12 = /^%/, U11 = /[\\^$*+?|[\]().{}]/g;
function x14(n, t, e) {
    var r = n < 0 ? "-" : "", u = (r ? -n : n) + "", i = u.length;
    return r + (i < e ? new Array(e - i + 1).join(t) + u : u);
}
function w17(n) {
    return n.replace(U11, "\\$&");
}
function p18(n) {
    return new RegExp("^(?:" + n.map(w17).join("|") + ")", "i");
}
function S11(n) {
    return new Map(n.map((n, t)=>[
            n.toLowerCase(),
            t
        ]));
}
function F15(n, t, e) {
    var r = M17.exec(t.slice(e, e + 1));
    return r ? (n.w = +r[0], e + r[0].length) : -1;
}
function L14(n, t, e) {
    var r = M17.exec(t.slice(e, e + 1));
    return r ? (n.u = +r[0], e + r[0].length) : -1;
}
function H16(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.U = +r[0], e + r[0].length) : -1;
}
function Y14(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.V = +r[0], e + r[0].length) : -1;
}
function A15(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.W = +r[0], e + r[0].length) : -1;
}
function Z14(n, t, e) {
    var r = M17.exec(t.slice(e, e + 4));
    return r ? (n.y = +r[0], e + r[0].length) : -1;
}
function W12(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), e + r[0].length) : -1;
}
function b16(n, t, e) {
    var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(e, e + 6));
    return r ? (n.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), e + r[0].length) : -1;
}
function V13(n, t, e) {
    var r = M17.exec(t.slice(e, e + 1));
    return r ? (n.q = 3 * r[0] - 3, e + r[0].length) : -1;
}
function j13(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.m = r[0] - 1, e + r[0].length) : -1;
}
function q15(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.d = +r[0], e + r[0].length) : -1;
}
function I12(n, t, e) {
    var r = M17.exec(t.slice(e, e + 3));
    return r ? (n.m = 0, n.d = +r[0], e + r[0].length) : -1;
}
function J16(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.H = +r[0], e + r[0].length) : -1;
}
function Q13(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.M = +r[0], e + r[0].length) : -1;
}
function X14(n, t, e) {
    var r = M17.exec(t.slice(e, e + 2));
    return r ? (n.S = +r[0], e + r[0].length) : -1;
}
function O12(n, t, e) {
    var r = M17.exec(t.slice(e, e + 3));
    return r ? (n.L = +r[0], e + r[0].length) : -1;
}
function N13(n, t, e) {
    var r = M17.exec(t.slice(e, e + 6));
    return r ? (n.L = Math.floor(r[0] / 1e3), e + r[0].length) : -1;
}
function P15(n, t, e) {
    var r = T12.exec(t.slice(e, e + 1));
    return r ? e + r[0].length : -1;
}
function B12(n, t, e) {
    var r = M17.exec(t.slice(e));
    return r ? (n.Q = +r[0], e + r[0].length) : -1;
}
function G16(n, t, e) {
    var r = M17.exec(t.slice(e));
    return r ? (n.s = +r[0], e + r[0].length) : -1;
}
function $18(n, t) {
    return x14(n.getDate(), t, 2);
}
function z14(n, t) {
    return x14(n.getHours(), t, 2);
}
function E12(n, t) {
    return x14(n.getHours() % 12 || 12, t, 2);
}
function R13(e, r) {
    return x14(1 + D14.count(B11(e), e), r, 3);
}
function _11(n, t) {
    return x14(n.getMilliseconds(), t, 3);
}
function k11(n, t) {
    return _11(n, t) + "000";
}
function K16(n, t) {
    return x14(n.getMonth() + 1, t, 2);
}
function nn2(n, t) {
    return x14(n.getMinutes(), t, 2);
}
function tn2(n, t) {
    return x14(n.getSeconds(), t, 2);
}
function en1(n) {
    var t = n.getDay();
    return 0 === t ? 7 : t;
}
function rn2(n, r) {
    return x14(Y13.count(B11(n) - 1, n), r, 2);
}
function un2(n) {
    var t = n.getDay();
    return t >= 4 || 0 === t ? w16(n) : w16.ceil(n);
}
function on1(n, e) {
    return n = un2(n), x14(w16.count(B11(n), n) + (4 === B11(n).getDay()), e, 2);
}
function cn1(n) {
    return n.getDay();
}
function an1(n, e) {
    return x14(v18.count(B11(n) - 1, n), e, 2);
}
function fn1(n, t) {
    return x14(n.getFullYear() % 100, t, 2);
}
function ln1(n, t) {
    return x14((n = un2(n)).getFullYear() % 100, t, 2);
}
function gn1(n, t) {
    return x14(n.getFullYear() % 1e4, t, 4);
}
function sn1(n, t) {
    var e = n.getDay();
    return x14((n = e >= 4 || 0 === e ? w16(n) : w16.ceil(n)).getFullYear() % 1e4, t, 4);
}
function hn1(n) {
    var t = n.getTimezoneOffset();
    return (t > 0 ? "-" : (t *= -1, "+")) + x14(t / 60 | 0, "0", 2) + x14(t % 60, "0", 2);
}
function yn1(n, t) {
    return x14(n.getUTCDate(), t, 2);
}
function vn1(n, t) {
    return x14(n.getUTCHours(), t, 2);
}
function dn1(n, t) {
    return x14(n.getUTCHours() % 12 || 12, t, 2);
}
function mn1(n, t) {
    return x14(1 + N12.count(ce4(n), n), t, 3);
}
function Dn1(n, t) {
    return x14(n.getUTCMilliseconds(), t, 3);
}
function Cn1(n, t) {
    return Dn1(n, t) + "000";
}
function Mn1(n, t) {
    return x14(n.getUTCMonth() + 1, t, 2);
}
function Tn(n, t) {
    return x14(n.getUTCMinutes(), t, 2);
}
function Un1(n, t) {
    return x14(n.getUTCSeconds(), t, 2);
}
function xn1(n) {
    var t = n.getUTCDay();
    return 0 === t ? 7 : t;
}
function wn1(n, t) {
    return x14(R12.count(ce4(n) - 1, n), t, 2);
}
function pn1(n) {
    var t = n.getUTCDay();
    return t >= 4 || 0 === t ? $17(n) : $17.ceil(n);
}
function Sn1(n, t) {
    return n = pn1(n), x14($17.count(ce4(n), n) + (4 === ce4(n).getUTCDay()), t, 2);
}
function Fn1(n) {
    return n.getUTCDay();
}
function Ln1(n, t) {
    return x14(V12.count(ce4(n) - 1, n), t, 2);
}
function Hn1(n, t) {
    return x14(n.getUTCFullYear() % 100, t, 2);
}
function Yn1(n, t) {
    return x14((n = pn1(n)).getUTCFullYear() % 100, t, 2);
}
function An1(n, t) {
    return x14(n.getUTCFullYear() % 1e4, t, 4);
}
function Zn1(n, t) {
    var e = n.getUTCDay();
    return x14((n = e >= 4 || 0 === e ? $17(n) : $17.ceil(n)).getUTCFullYear() % 1e4, t, 4);
}
function Wn1() {
    return "+0000";
}
function bn1() {
    return "%";
}
function Vn1(n) {
    return +n;
}
function jn1(n) {
    return Math.floor(+n / 1e3);
}
function qn1(n) {
    return y17 = h24(n), v19 = y17.format, d17 = y17.parse, m18 = y17.utcFormat, D15 = y17.utcParse, y17;
}
qn1({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: [
        "AM",
        "PM"
    ],
    days: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ],
    shortDays: [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
    ],
    months: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ],
    shortMonths: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ]
});
var In1 = "%Y-%m-%dT%H:%M:%S.%LZ";
Date.prototype.toISOString ? function(n) {
    return n.toISOString();
} : m18(In1);
+new Date("2000-01-01T00:00:00.000Z") ? function(n) {
    var t = new Date(n);
    return isNaN(t) ? null : t;
} : D15(In1);
function B13(n, t) {
    switch(arguments.length){
        case 0:
            break;
        case 1:
            this.range(n);
            break;
        default:
            this.range(t).domain(n);
    }
    return this;
}
function C14(n, t) {
    switch(arguments.length){
        case 0:
            break;
        case 1:
            "function" == typeof n ? this.interpolator(n) : this.range(n);
            break;
        default:
            this.domain(n), "function" == typeof t ? this.interpolator(t) : this.range(t);
    }
    return this;
}
const z15 = Symbol("implicit");
function Y15() {
    var t = new e1, r = [], e = [], u = z15;
    function a(n) {
        let a = t.get(n);
        if (void 0 === a) {
            if (u !== z15) return u;
            t.set(n, a = r.push(n) - 1);
        }
        return e[a % e.length];
    }
    return a.domain = function(e) {
        if (!arguments.length) return r.slice();
        r = [], t = new e1;
        for (const n of e)t.has(n) || t.set(n, r.push(n) - 1);
        return a;
    }, a.range = function(n) {
        return arguments.length ? (e = Array.from(n), a) : e.slice();
    }, a.unknown = function(n) {
        return arguments.length ? (u = n, a) : u;
    }, a.copy = function() {
        return Y15(r, e).unknown(u);
    }, B13.apply(a, arguments), a;
}
function j14() {
    var n, r, e = Y15().unknown(void 0), u = e.domain, a = e.range, o = 0, i = 1, c = !1, l = 0, f = 0, s = .5;
    function p() {
        var e = u().length, p = i < o, h = p ? i : o, g = p ? o : i;
        n = (g - h) / Math.max(1, e - l + 2 * f), c && (n = Math.floor(n)), h += (g - h - n * (e - l)) * s, r = n * (1 - l), c && (h = Math.round(h), r = Math.round(r));
        var m = ht6(e).map(function(t) {
            return h + n * t;
        });
        return a(p ? m.reverse() : m);
    }
    return delete e.unknown, e.domain = function(n) {
        return arguments.length ? (u(n), p()) : u();
    }, e.range = function(n) {
        return arguments.length ? ([o, i] = n, o = +o, i = +i, p()) : [
            o,
            i
        ];
    }, e.rangeRound = function(n) {
        return [o, i] = n, o = +o, i = +i, c = !0, p();
    }, e.bandwidth = function() {
        return r;
    }, e.step = function() {
        return n;
    }, e.round = function(n) {
        return arguments.length ? (c = !!n, p()) : c;
    }, e.padding = function(n) {
        return arguments.length ? (l = Math.min(1, f = +n), p()) : l;
    }, e.paddingInner = function(n) {
        return arguments.length ? (l = Math.min(1, n), p()) : l;
    }, e.paddingOuter = function(n) {
        return arguments.length ? (f = +n, p()) : f;
    }, e.align = function(n) {
        return arguments.length ? (s = Math.max(0, Math.min(1, n)), p()) : s;
    }, e.copy = function() {
        return j14(u(), [
            o,
            i
        ]).round(c).paddingInner(l).paddingOuter(f).align(s);
    }, B13.apply(p(), arguments);
}
function G17(n) {
    var t = n.copy;
    return n.padding = n.paddingOuter, delete n.paddingInner, delete n.paddingOuter, n.copy = function() {
        return G17(t());
    }, n;
}
function H17() {
    return G17(j14.apply(null, arguments).paddingInner(1));
}
function J17(n) {
    return +n;
}
var K17 = [
    0,
    1
];
function V14(n) {
    return n;
}
function W13(n, t) {
    return (t -= n = +n) ? function(r) {
        return (r - n) / t;
    } : (r = isNaN(t) ? NaN : .5, function() {
        return r;
    });
    var r;
}
function X15(n, t, r) {
    var e = n[0], u = n[1], a = t[0], o = t[1];
    return u < e ? (e = W13(u, e), a = r(o, a)) : (e = W13(e, u), a = r(a, o)), function(n) {
        return a(e(n));
    };
}
function Z15(n, t, e) {
    var u = Math.min(n.length, t.length) - 1, a = new Array(u), o = new Array(u), i = -1;
    for(n[u] < n[0] && (n = n.slice().reverse(), t = t.slice().reverse()); ++i < u;)a[i] = W13(n[i], n[i + 1]), o[i] = e(t[i], t[i + 1]);
    return function(t) {
        var e = u16(n, t, 1, u) - 1;
        return o[e](a[e](t));
    };
}
function $19(n, t) {
    return t.domain(n.domain()).range(n.range()).interpolate(n.interpolate()).clamp(n.clamp()).unknown(n.unknown());
}
function _12() {
    var n, t, r, e, u, a, o = K17, i = K17, c = R8, p = V14;
    function h() {
        var n, t, r, c = Math.min(o.length, i.length);
        return p !== V14 && (n = o[0], t = o[c - 1], n > t && (r = n, n = t, t = r), p = function(r) {
            return Math.max(n, Math.min(t, r));
        }), e = c > 2 ? Z15 : X15, u = a = null, g;
    }
    function g(t) {
        return null == t || isNaN(t = +t) ? r : (u || (u = e(o.map(n), i, c)))(n(p(t)));
    }
    return g.invert = function(r) {
        return p(t((a || (a = e(i, o.map(n), X8)))(r)));
    }, g.domain = function(n) {
        return arguments.length ? (o = Array.from(n, J17), h()) : o.slice();
    }, g.range = function(n) {
        return arguments.length ? (i = Array.from(n), h()) : i.slice();
    }, g.rangeRound = function(n) {
        return i = Array.from(n), c = j7, h();
    }, g.clamp = function(n) {
        return arguments.length ? (p = !!n || V14, h()) : p !== V14;
    }, g.interpolate = function(n) {
        return arguments.length ? (c = n, h()) : c;
    }, g.unknown = function(n) {
        return arguments.length ? (r = n, g) : r;
    }, function(r, e) {
        return n = r, t = e, h();
    };
}
function nn3() {
    return _12()(V14, V14);
}
function tn3(n, t, r, u) {
    var a, o = Q11(n, t, r);
    switch((u = e19(null == u ? ",f" : u)).type){
        case "s":
            var i = Math.max(Math.abs(n), Math.abs(t));
            return null != u.precision || isNaN(a = v17(o, i)) || (u.precision = a), u17(u, i);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
            null != u.precision || isNaN(a = M15(o, Math.max(Math.abs(n), Math.abs(t)))) || (u.precision = a - ("e" === u.type));
            break;
        case "f":
        case "%":
            null != u.precision || isNaN(a = p16(o)) || (u.precision = a - 2 * ("%" === u.type));
    }
    return l18(u);
}
function rn3(n) {
    var t = n.domain;
    return n.ticks = function(n) {
        var r = t();
        return K14(r[0], r[r.length - 1], null == n ? 10 : n);
    }, n.tickFormat = function(n, r) {
        var e = t();
        return tn3(e[0], e[e.length - 1], null == n ? 10 : n, r);
    }, n.nice = function(r) {
        null == r && (r = 10);
        var e, u, o = t(), i = 0, c = o.length - 1, l = o[i], f = o[c], s = 10;
        for(f < l && (u = l, l = f, f = u, u = i, i = c, c = u); s-- > 0;){
            if ((u = P13(l, f, r)) === e) return o[i] = l, o[c] = f, t(o);
            if (u > 0) l = Math.floor(l / u) * u, f = Math.ceil(f / u) * u;
            else {
                if (!(u < 0)) break;
                l = Math.ceil(l * u) / u, f = Math.floor(f * u) / u;
            }
            e = u;
        }
        return n;
    }, n;
}
function en2() {
    var n = nn3();
    return n.copy = function() {
        return $19(n, en2());
    }, B13.apply(n, arguments), rn3(n);
}
function un3(n) {
    var t;
    function r(n) {
        return null == n || isNaN(n = +n) ? t : n;
    }
    return r.invert = r, r.domain = r.range = function(t) {
        return arguments.length ? (n = Array.from(t, J17), r) : n.slice();
    }, r.unknown = function(n) {
        return arguments.length ? (t = n, r) : t;
    }, r.copy = function() {
        return un3(n).unknown(t);
    }, n = arguments.length ? Array.from(n, J17) : [
        0,
        1
    ], rn3(r);
}
function an2(n, t) {
    var r, e = 0, u = (n = n.slice()).length - 1, a = n[e], o = n[u];
    return o < a && (r = e, e = u, u = r, r = a, a = o, o = r), n[e] = t.floor(a), n[u] = t.ceil(o), n;
}
function on2(n) {
    return Math.log(n);
}
function cn2(n) {
    return Math.exp(n);
}
function ln2(n) {
    return -Math.log(-n);
}
function fn2(n) {
    return -Math.exp(-n);
}
function sn2(n) {
    return isFinite(n) ? +("1e" + n) : n < 0 ? 0 : n;
}
function pn2(n) {
    return (t, r)=>-n(-t, r);
}
function hn2(n) {
    const t = n(on2, cn2), r = t.domain;
    let e, a, o = 10;
    function i() {
        return e = function(n) {
            return n === Math.E ? Math.log : 10 === n && Math.log10 || 2 === n && Math.log2 || (n = Math.log(n), (t)=>Math.log(t) / n);
        }(o), a = function(n) {
            return 10 === n ? sn2 : n === Math.E ? Math.exp : (t)=>Math.pow(n, t);
        }(o), r()[0] < 0 ? (e = pn2(e), a = pn2(a), n(ln2, fn2)) : n(on2, cn2), t;
    }
    return t.base = function(n) {
        return arguments.length ? (o = +n, i()) : o;
    }, t.domain = function(n) {
        return arguments.length ? (r(n), i()) : r();
    }, t.ticks = (n)=>{
        const t = r();
        let i = t[0], c = t[t.length - 1];
        const l = c < i;
        l && ([i, c] = [
            c,
            i
        ]);
        let f, s, p = e(i), h = e(c);
        const g = null == n ? 10 : +n;
        let m = [];
        if (!(o % 1) && h - p < g) {
            if (p = Math.floor(p), h = Math.ceil(h), i > 0) {
                for(; p <= h; ++p)for(f = 1; f < o; ++f)if (s = p < 0 ? f / a(-p) : f * a(p), !(s < i)) {
                    if (s > c) break;
                    m.push(s);
                }
            } else for(; p <= h; ++p)for(f = o - 1; f >= 1; --f)if (s = p > 0 ? f / a(-p) : f * a(p), !(s < i)) {
                if (s > c) break;
                m.push(s);
            }
            2 * m.length < g && (m = K14(i, c, g));
        } else m = K14(p, h, Math.min(h - p, g)).map(a);
        return l ? m.reverse() : m;
    }, t.tickFormat = (n, r)=>{
        if (null == n && (n = 10), null == r && (r = 10 === o ? "s" : ","), "function" != typeof r && (o % 1 || null != (r = e19(r)).precision || (r.trim = !0), r = l18(r)), n === 1 / 0) return r;
        const u = Math.max(1, o * n / t.ticks().length);
        return (n)=>{
            let t = n / a(Math.round(e(n)));
            return t * o < o - .5 && (t *= o), t <= u ? r(n) : "";
        };
    }, t.nice = ()=>r(an2(r(), {
            floor: (n)=>a(Math.floor(e(n))),
            ceil: (n)=>a(Math.ceil(e(n)))
        })), t;
}
function gn2() {
    const n = hn2(_12()).domain([
        1,
        10
    ]);
    return n.copy = ()=>$19(n, gn2()).base(n.base()), B13.apply(n, arguments), n;
}
function mn2(n) {
    return function(t) {
        return Math.sign(t) * Math.log1p(Math.abs(t / n));
    };
}
function dn2(n) {
    return function(t) {
        return Math.sign(t) * Math.expm1(Math.abs(t)) * n;
    };
}
function yn2(n) {
    var t = 1, r = n(mn2(t), dn2(t));
    return r.constant = function(r) {
        return arguments.length ? n(mn2(t = +r), dn2(t)) : t;
    }, rn3(r);
}
function vn2() {
    var n = yn2(_12());
    return n.copy = function() {
        return $19(n, vn2()).constant(n.constant());
    }, B13.apply(n, arguments);
}
function Mn2(n) {
    return function(t) {
        return t < 0 ? -Math.pow(-t, n) : Math.pow(t, n);
    };
}
function wn2(n) {
    return n < 0 ? -Math.sqrt(-n) : Math.sqrt(n);
}
function kn(n) {
    return n < 0 ? -n * n : n * n;
}
function Nn1(n) {
    var t = n(V14, V14), r = 1;
    return t.exponent = function(t) {
        return arguments.length ? 1 === (r = +t) ? n(V14, V14) : .5 === r ? n(wn2, kn) : n(Mn2(r), Mn2(1 / r)) : r;
    }, rn3(t);
}
function xn2() {
    var n = Nn1(_12());
    return n.copy = function() {
        return $19(n, xn2()).exponent(n.exponent());
    }, B13.apply(n, arguments), n;
}
function Sn2() {
    var n, t = [], e = [], u = [];
    function a() {
        var n = 0, r = Math.max(1, e.length);
        for(u = new Array(r - 1); ++n < r;)u[n - 1] = nt6(t, n / r);
        return c;
    }
    function c(t) {
        return null == t || isNaN(t = +t) ? n : e[u16(u, t)];
    }
    return c.invertExtent = function(n) {
        var r = e.indexOf(n);
        return r < 0 ? [
            NaN,
            NaN
        ] : [
            r > 0 ? u[r - 1] : t[0],
            r < u.length ? u[r] : t[t.length - 1]
        ];
    }, c.domain = function(n) {
        if (!arguments.length) return t.slice();
        t = [];
        for (let r of n)null == r || isNaN(r = +r) || t.push(r);
        return t.sort(r18), a();
    }, c.range = function(n) {
        return arguments.length ? (e = Array.from(n), a()) : e.slice();
    }, c.unknown = function(t) {
        return arguments.length ? (n = t, c) : n;
    }, c.quantiles = function() {
        return u.slice();
    }, c.copy = function() {
        return Sn2().domain(t).range(e).unknown(n);
    }, B13.apply(c, arguments);
}
function In2() {
    var n, t = [
        .5
    ], e = [
        0,
        1
    ], u = 1;
    function a(a) {
        return null != a && a <= a ? e[u16(t, a, 0, u)] : n;
    }
    return a.domain = function(n) {
        return arguments.length ? (t = Array.from(n), u = Math.min(t.length, e.length - 1), a) : t.slice();
    }, a.range = function(n) {
        return arguments.length ? (e = Array.from(n), u = Math.min(t.length, e.length - 1), a) : e.slice();
    }, a.invertExtent = function(n) {
        var r = e.indexOf(n);
        return [
            t[r - 1],
            t[r]
        ];
    }, a.unknown = function(t) {
        return arguments.length ? (n = t, a) : n;
    }, a.copy = function() {
        return In2().domain(t).range(e).unknown(n);
    }, B13.apply(a, arguments);
}
function On(n) {
    return new Date(n);
}
function Rn1(n) {
    return n instanceof Date ? +n : +new Date(+n);
}
function En1(n, t, r, e, u, a, o, i, c, l) {
    var f = nn3(), s = f.invert, p = f.domain, h = l(".%L"), g = l(":%S"), m = l("%I:%M"), d = l("%I %p"), y = l("%a %d"), v = l("%b %d"), M = l("%B"), w = l("%Y");
    function k(n) {
        return (c(n) < n ? h : i(n) < n ? g : o(n) < n ? m : a(n) < n ? d : e(n) < n ? u(n) < n ? y : v : r(n) < n ? M : w)(n);
    }
    return f.invert = function(n) {
        return new Date(s(n));
    }, f.domain = function(n) {
        return arguments.length ? p(Array.from(n, Rn1)) : p().map(On);
    }, f.ticks = function(t) {
        var r = p();
        return n(r[0], r[r.length - 1], null == t ? 10 : t);
    }, f.tickFormat = function(n, t) {
        return null == t ? k : l(t);
    }, f.nice = function(n) {
        var r = p();
        return n && "function" == typeof n.range || (n = t(r[0], r[r.length - 1], null == n ? 10 : n)), n ? p(an2(r, n)) : f;
    }, f.copy = function() {
        return $19(f, En1(n, t, r, e, u, a, o, i, c, l));
    }, f;
}
function Ln2() {
    return B13.apply(En1(Me3, Ce2, B11, q14, Y13, D14, d16, C12, m17, v19).domain([
        new Date(2e3, 0, 1),
        new Date(2e3, 0, 2)
    ]), arguments);
}
function Fn2() {
    return B13.apply(En1(Te2, me4, ce4, se4, R12, N12, K15, G15, m17, m18).domain([
        Date.UTC(2e3, 0, 1),
        Date.UTC(2e3, 0, 2)
    ]), arguments);
}
function Tn1(n, t) {
    return t.domain(n.domain()).interpolator(n.interpolator()).clamp(n.clamp()).unknown(n.unknown());
}
function jn2() {
    var n, t, r, e, u, a, o, i = 0, c = .5, l = 1, h = 1, g = V14, m = !1;
    function d(n) {
        return isNaN(n = +n) ? o : (n = .5 + ((n = +a(n)) - t) * (h * n < h * t ? e : u), g(m ? Math.max(0, Math.min(1, n)) : n));
    }
    function y(n) {
        return function(t) {
            var r, e, u;
            return arguments.length ? ([r, e, u] = t, g = U6(n, [
                r,
                e,
                u
            ]), d) : [
                g(0),
                g(.5),
                g(1)
            ];
        };
    }
    return d.domain = function(o) {
        return arguments.length ? ([i, c, l] = o, n = a(i = +i), t = a(c = +c), r = a(l = +l), e = n === t ? 0 : .5 / (t - n), u = t === r ? 0 : .5 / (r - t), h = t < n ? -1 : 1, d) : [
            i,
            c,
            l
        ];
    }, d.clamp = function(n) {
        return arguments.length ? (m = !!n, d) : m;
    }, d.interpolator = function(n) {
        return arguments.length ? (g = n, d) : g;
    }, d.range = y(R8), d.rangeRound = y(j7), d.unknown = function(n) {
        return arguments.length ? (o = n, d) : o;
    }, function(o) {
        return a = o, n = o(i), t = o(c), r = o(l), e = n === t ? 0 : .5 / (t - n), u = t === r ? 0 : .5 / (r - t), h = t < n ? -1 : 1, d;
    };
}
function Gn1() {
    var n = rn3(jn2()(V14));
    return n.copy = function() {
        return Tn1(n, Gn1());
    }, C14.apply(n, arguments);
}
function Hn2() {
    var n = hn2(jn2()).domain([
        .1,
        1,
        10
    ]);
    return n.copy = function() {
        return Tn1(n, Hn2()).base(n.base());
    }, C14.apply(n, arguments);
}
function Jn1() {
    var n = yn2(jn2());
    return n.copy = function() {
        return Tn1(n, Jn1()).constant(n.constant());
    }, C14.apply(n, arguments);
}
function Kn1() {
    var n = Nn1(jn2());
    return n.copy = function() {
        return Tn1(n, Kn1()).exponent(n.exponent());
    }, C14.apply(n, arguments);
}
function c20(f) {
    for(var e = f.length / 6 | 0, a = new Array(e), d = 0; d < e;)a[d] = "#" + f.slice(6 * d, 6 * ++d);
    return a;
}
var b17 = c20("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf"), t17 = c20("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666"), r22 = c20("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666"), n22 = c20("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0"), s25 = c20("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928"), o21 = c20("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2"), m19 = c20("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc"), h25 = c20("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999"), l20 = c20("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3"), p19 = c20("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f"), i25 = c20("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab"), u20 = (e)=>M7(e[e.length - 1]), M18 = new Array(3).concat("d8b365f5f5f55ab4ac", "a6611adfc27d80cdc1018571", "a6611adfc27df5f5f580cdc1018571", "8c510ad8b365f6e8c3c7eae55ab4ac01665e", "8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e", "8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e", "8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e", "5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30", "5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30").map(c20), y18 = u20(M18), w18 = new Array(3).concat("af8dc3f7f7f77fbf7b", "7b3294c2a5cfa6dba0008837", "7b3294c2a5cff7f7f7a6dba0008837", "762a83af8dc3e7d4e8d9f0d37fbf7b1b7837", "762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837", "762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837", "762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837", "40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b", "40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b").map(c20), A16 = u20(w18), P16 = new Array(3).concat("e9a3c9f7f7f7a1d76a", "d01c8bf1b6dab8e1864dac26", "d01c8bf1b6daf7f7f7b8e1864dac26", "c51b7de9a3c9fde0efe6f5d0a1d76a4d9221", "c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221", "c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221", "c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221", "8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419", "8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419").map(c20), B14 = u20(P16), G18 = new Array(3).concat("998ec3f7f7f7f1a340", "5e3c99b2abd2fdb863e66101", "5e3c99b2abd2f7f7f7fdb863e66101", "542788998ec3d8daebfee0b6f1a340b35806", "542788998ec3d8daebf7f7f7fee0b6f1a340b35806", "5427888073acb2abd2d8daebfee0b6fdb863e08214b35806", "5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806", "2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08", "2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08").map(c20), R14 = u20(G18), Y16 = new Array(3).concat("ef8a62f7f7f767a9cf", "ca0020f4a58292c5de0571b0", "ca0020f4a582f7f7f792c5de0571b0", "b2182bef8a62fddbc7d1e5f067a9cf2166ac", "b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac", "b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac", "b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac", "67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061", "67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061").map(c20), x15 = u20(Y16), O13 = new Array(3).concat("ef8a62ffffff999999", "ca0020f4a582bababa404040", "ca0020f4a582ffffffbababa404040", "b2182bef8a62fddbc7e0e0e09999994d4d4d", "b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d", "b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d", "b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d", "67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a", "67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a").map(c20), g18 = u20(O13), v20 = new Array(3).concat("fc8d59ffffbf91bfdb", "d7191cfdae61abd9e92c7bb6", "d7191cfdae61ffffbfabd9e92c7bb6", "d73027fc8d59fee090e0f3f891bfdb4575b4", "d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4", "d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4", "d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4", "a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695", "a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695").map(c20), S12 = u20(v20), C15 = new Array(3).concat("fc8d59ffffbf91cf60", "d7191cfdae61a6d96a1a9641", "d7191cfdae61ffffbfa6d96a1a9641", "d73027fc8d59fee08bd9ef8b91cf601a9850", "d73027fc8d59fee08bffffbfd9ef8b91cf601a9850", "d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850", "d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850", "a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837", "a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837").map(c20), I13 = u20(C15), D16 = new Array(3).concat("fc8d59ffffbf99d594", "d7191cfdae61abdda42b83ba", "d7191cfdae61ffffbfabdda42b83ba", "d53e4ffc8d59fee08be6f59899d5943288bd", "d53e4ffc8d59fee08bffffbfe6f59899d5943288bd", "d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd", "d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd", "9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2", "9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2").map(c20), T13 = u20(D16), k12 = new Array(3).concat("e5f5f999d8c92ca25f", "edf8fbb2e2e266c2a4238b45", "edf8fbb2e2e266c2a42ca25f006d2c", "edf8fbccece699d8c966c2a42ca25f006d2c", "edf8fbccece699d8c966c2a441ae76238b45005824", "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824", "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b").map(c20), V15 = u20(k12), W14 = new Array(3).concat("e0ecf49ebcda8856a7", "edf8fbb3cde38c96c688419d", "edf8fbb3cde38c96c68856a7810f7c", "edf8fbbfd3e69ebcda8c96c68856a7810f7c", "edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b", "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b", "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b").map(c20), j15 = u20(W14), q16 = new Array(3).concat("e0f3dba8ddb543a2ca", "f0f9e8bae4bc7bccc42b8cbe", "f0f9e8bae4bc7bccc443a2ca0868ac", "f0f9e8ccebc5a8ddb57bccc443a2ca0868ac", "f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e", "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e", "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081").map(c20), z16 = u20(q16), E13 = new Array(3).concat("fee8c8fdbb84e34a33", "fef0d9fdcc8afc8d59d7301f", "fef0d9fdcc8afc8d59e34a33b30000", "fef0d9fdd49efdbb84fc8d59e34a33b30000", "fef0d9fdd49efdbb84fc8d59ef6548d7301f990000", "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000", "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000").map(c20), F16 = u20(E13), H18 = new Array(3).concat("ece2f0a6bddb1c9099", "f6eff7bdc9e167a9cf02818a", "f6eff7bdc9e167a9cf1c9099016c59", "f6eff7d0d1e6a6bddb67a9cf1c9099016c59", "f6eff7d0d1e6a6bddb67a9cf3690c002818a016450", "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450", "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636").map(c20), J18 = u20(H18), K18 = new Array(3).concat("ece7f2a6bddb2b8cbe", "f1eef6bdc9e174a9cf0570b0", "f1eef6bdc9e174a9cf2b8cbe045a8d", "f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d", "f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b", "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b", "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858").map(c20), L15 = u20(K18), N14 = new Array(3).concat("e7e1efc994c7dd1c77", "f1eef6d7b5d8df65b0ce1256", "f1eef6d7b5d8df65b0dd1c77980043", "f1eef6d4b9dac994c7df65b0dd1c77980043", "f1eef6d4b9dac994c7df65b0e7298ace125691003f", "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f", "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f").map(c20), Q14 = u20(N14), U12 = new Array(3).concat("fde0ddfa9fb5c51b8a", "feebe2fbb4b9f768a1ae017e", "feebe2fbb4b9f768a1c51b8a7a0177", "feebe2fcc5c0fa9fb5f768a1c51b8a7a0177", "feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177", "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177", "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a").map(c20), X16 = u20(U12), Z16 = new Array(3).concat("edf8b17fcdbb2c7fb8", "ffffcca1dab441b6c4225ea8", "ffffcca1dab441b6c42c7fb8253494", "ffffccc7e9b47fcdbb41b6c42c7fb8253494", "ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84", "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84", "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58").map(c20), $20 = u20(Z16), _13 = new Array(3).concat("f7fcb9addd8e31a354", "ffffccc2e69978c679238443", "ffffccc2e69978c67931a354006837", "ffffccd9f0a3addd8e78c67931a354006837", "ffffccd9f0a3addd8e78c67941ab5d238443005a32", "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32", "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529").map(c20), ff = u20(_13), ef = new Array(3).concat("fff7bcfec44fd95f0e", "ffffd4fed98efe9929cc4c02", "ffffd4fed98efe9929d95f0e993404", "ffffd4fee391fec44ffe9929d95f0e993404", "ffffd4fee391fec44ffe9929ec7014cc4c028c2d04", "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04", "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506").map(c20), af = u20(ef), df = new Array(3).concat("ffeda0feb24cf03b20", "ffffb2fecc5cfd8d3ce31a1c", "ffffb2fecc5cfd8d3cf03b20bd0026", "ffffb2fed976feb24cfd8d3cf03b20bd0026", "ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026", "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026", "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026").map(c20), cf = u20(df), bf = new Array(3).concat("deebf79ecae13182bd", "eff3ffbdd7e76baed62171b5", "eff3ffbdd7e76baed63182bd08519c", "eff3ffc6dbef9ecae16baed63182bd08519c", "eff3ffc6dbef9ecae16baed64292c62171b5084594", "f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594", "f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b").map(c20), tf = u20(bf), rf = new Array(3).concat("e5f5e0a1d99b31a354", "edf8e9bae4b374c476238b45", "edf8e9bae4b374c47631a354006d2c", "edf8e9c7e9c0a1d99b74c47631a354006d2c", "edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32", "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32", "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b").map(c20), nf = u20(rf), sf = new Array(3).concat("f0f0f0bdbdbd636363", "f7f7f7cccccc969696525252", "f7f7f7cccccc969696636363252525", "f7f7f7d9d9d9bdbdbd969696636363252525", "f7f7f7d9d9d9bdbdbd969696737373525252252525", "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525", "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000").map(c20), of = u20(sf), mf = new Array(3).concat("efedf5bcbddc756bb1", "f2f0f7cbc9e29e9ac86a51a3", "f2f0f7cbc9e29e9ac8756bb154278f", "f2f0f7dadaebbcbddc9e9ac8756bb154278f", "f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486", "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486", "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d").map(c20), hf = u20(mf), lf = new Array(3).concat("fee0d2fc9272de2d26", "fee5d9fcae91fb6a4acb181d", "fee5d9fcae91fb6a4ade2d26a50f15", "fee5d9fcbba1fc9272fb6a4ade2d26a50f15", "fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d", "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d", "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d").map(c20), pf = u20(lf), uf = new Array(3).concat("fee6cefdae6be6550d", "feeddefdbe85fd8d3cd94701", "feeddefdbe85fd8d3ce6550da63603", "feeddefdd0a2fdae6bfd8d3ce6550da63603", "feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04", "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04", "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704").map(c20), Mf = u20(uf);
function yf(f) {
    return f = Math.max(0, Math.min(1, f)), "rgb(" + Math.max(0, Math.min(255, Math.round(-4.54 - f * (35.34 - f * (2381.73 - f * (6402.7 - f * (7024.72 - 2710.57 * f))))))) + ", " + Math.max(0, Math.min(255, Math.round(32.49 + f * (170.73 + f * (52.82 - f * (131.46 - f * (176.58 - 67.37 * f))))))) + ", " + Math.max(0, Math.min(255, Math.round(81.24 + f * (442.36 - f * (2482.43 - f * (6167.24 - f * (6614.94 - 2475.67 * f))))))) + ")";
}
var wf = J8(ct3(300, .5, 0), ct3(-240, .5, 1)), Af = J8(ct3(-100, .75, .35), ct3(80, 1.5, .8)), Pf = J8(ct3(260, .75, .35), ct3(80, 1.5, .8)), Bf = ct3();
function Gf(f) {
    (f < 0 || f > 1) && (f -= Math.floor(f));
    var e = Math.abs(f - .5);
    return Bf.h = 360 * f - 100, Bf.s = 1.5 - 1.5 * e, Bf.l = .8 - .9 * e, Bf + "";
}
var Rf = k8(), Yf = Math.PI / 3, xf = 2 * Math.PI / 3;
function Of(f) {
    var e;
    return f = (.5 - f) * Math.PI, Rf.r = 255 * (e = Math.sin(f)) * e, Rf.g = 255 * (e = Math.sin(f + Yf)) * e, Rf.b = 255 * (e = Math.sin(f + xf)) * e, Rf + "";
}
function gf(f) {
    return f = Math.max(0, Math.min(1, f)), "rgb(" + Math.max(0, Math.min(255, Math.round(34.61 + f * (1172.33 - f * (10793.56 - f * (33300.12 - f * (38394.49 - 14825.05 * f))))))) + ", " + Math.max(0, Math.min(255, Math.round(23.31 + f * (557.33 + f * (1225.33 - f * (3574.96 - f * (1073.77 + 707.56 * f))))))) + ", " + Math.max(0, Math.min(255, Math.round(27.2 + f * (3211.1 - f * (15327.97 - f * (27814 - f * (22569.18 - 6838.66 * f))))))) + ")";
}
function vf(f) {
    var e = f.length;
    return function(a) {
        return f[Math.max(0, Math.min(e - 1, Math.floor(a * e)))];
    };
}
var Sf = vf(c20("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725")), Cf = vf(c20("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf")), If = vf(c20("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4")), Df = vf(c20("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));
function n23(t) {
    return function() {
        return t;
    };
}
const s26 = Math.cos, h26 = Math.min, _14 = Math.sin, r23 = Math.sqrt, l21 = Math.PI, u21 = 2 * l21;
function y19(n) {
    let i = 3;
    return n.digits = function(t) {
        if (!arguments.length) return i;
        if (null == t) i = null;
        else {
            const n = Math.floor(t);
            if (!(n >= 0)) throw new RangeError(`invalid digits: ${t}`);
            i = n;
        }
        return n;
    }, ()=>new e16(i);
}
Array.prototype.slice;
function w19(t) {
    return "object" == typeof t && "length" in t ? t : Array.from(t);
}
function k13(t) {
    this._context = t;
}
function N15(t) {
    return new k13(t);
}
function S13(t) {
    return t[0];
}
function E14(t) {
    return t[1];
}
function A17(t, i) {
    var e = n23(!0), s = null, o = N15, h = null, _ = y19(r);
    function r(n) {
        var r, a, l, c = (n = w19(n)).length, u = !1;
        for(null == s && (h = o(l = _())), r = 0; r <= c; ++r)!(r < c && e(a = n[r], r, n)) === u && ((u = !u) ? h.lineStart() : h.lineEnd()), u && h.point(+t(a, r, n), +i(a, r, n));
        if (l) return h = null, l + "" || null;
    }
    return t = "function" == typeof t ? t : void 0 === t ? S13 : n23(t), i = "function" == typeof i ? i : void 0 === i ? E14 : n23(i), r.x = function(i) {
        return arguments.length ? (t = "function" == typeof i ? i : n23(+i), r) : t;
    }, r.y = function(t) {
        return arguments.length ? (i = "function" == typeof t ? t : n23(+t), r) : i;
    }, r.defined = function(t) {
        return arguments.length ? (e = "function" == typeof t ? t : n23(!!t), r) : e;
    }, r.curve = function(t) {
        return arguments.length ? (o = t, null != s && (h = o(s)), r) : o;
    }, r.context = function(t) {
        return arguments.length ? (null == t ? s = h = null : h = o(s = t), r) : s;
    }, r;
}
function M19(t, i, e) {
    var s = null, o = n23(!0), h = null, _ = N15, r = null, a = y19(l);
    function l(n) {
        var l, c, u, f, y, x = (n = w19(n)).length, p = !1, v = new Array(x), d = new Array(x);
        for(null == h && (r = _(y = a())), l = 0; l <= x; ++l){
            if (!(l < x && o(f = n[l], l, n)) === p) if (p = !p) c = l, r.areaStart(), r.lineStart();
            else {
                for(r.lineEnd(), r.lineStart(), u = l - 1; u >= c; --u)r.point(v[u], d[u]);
                r.lineEnd(), r.areaEnd();
            }
            p && (v[l] = +t(f, l, n), d[l] = +i(f, l, n), r.point(s ? +s(f, l, n) : v[l], e ? +e(f, l, n) : d[l]));
        }
        if (y) return r = null, y + "" || null;
    }
    function c() {
        return A17().defined(o).curve(_).context(h);
    }
    return t = "function" == typeof t ? t : void 0 === t ? S13 : n23(+t), i = "function" == typeof i ? i : n23(void 0 === i ? 0 : +i), e = "function" == typeof e ? e : void 0 === e ? E14 : n23(+e), l.x = function(i) {
        return arguments.length ? (t = "function" == typeof i ? i : n23(+i), s = null, l) : t;
    }, l.x0 = function(i) {
        return arguments.length ? (t = "function" == typeof i ? i : n23(+i), l) : t;
    }, l.x1 = function(t) {
        return arguments.length ? (s = null == t ? null : "function" == typeof t ? t : n23(+t), l) : s;
    }, l.y = function(t) {
        return arguments.length ? (i = "function" == typeof t ? t : n23(+t), e = null, l) : i;
    }, l.y0 = function(t) {
        return arguments.length ? (i = "function" == typeof t ? t : n23(+t), l) : i;
    }, l.y1 = function(t) {
        return arguments.length ? (e = null == t ? null : "function" == typeof t ? t : n23(+t), l) : e;
    }, l.lineX0 = l.lineY0 = function() {
        return c().x(t).y(i);
    }, l.lineY1 = function() {
        return c().x(t).y(e);
    }, l.lineX1 = function() {
        return c().x(s).y(i);
    }, l.defined = function(t) {
        return arguments.length ? (o = "function" == typeof t ? t : n23(!!t), l) : o;
    }, l.curve = function(t) {
        return arguments.length ? (_ = t, null != h && (r = _(h)), l) : _;
    }, l.context = function(t) {
        return arguments.length ? (null == t ? h = r = null : r = _(h = t), l) : h;
    }, l;
}
k13.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._point = 0;
    },
    lineEnd: function() {
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                break;
            case 1:
                this._point = 2;
            default:
                this._context.lineTo(t, n);
        }
    }
};
X17(N15);
function z17(t) {
    this._curve = t;
}
function X17(t) {
    function n(n) {
        return new z17(t(n));
    }
    return n._curve = t, n;
}
z17.prototype = {
    areaStart: function() {
        this._curve.areaStart();
    },
    areaEnd: function() {
        this._curve.areaEnd();
    },
    lineStart: function() {
        this._curve.lineStart();
    },
    lineEnd: function() {
        this._curve.lineEnd();
    },
    point: function(t, n) {
        this._curve.point(n * Math.sin(t), n * -Math.cos(t));
    }
};
class I14 {
    constructor(t, n){
        this._context = t, this._x = n;
    }
    areaStart() {
        this._line = 0;
    }
    areaEnd() {
        this._line = NaN;
    }
    lineStart() {
        this._point = 0;
    }
    lineEnd() {
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    }
    point(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                break;
            case 1:
                this._point = 2;
            default:
                this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, n, t, n) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + n) / 2, t, this._y0, t, n);
        }
        this._x0 = t, this._y0 = n;
    }
}
function L16(t) {
    return new I14(t, !0);
}
function W15(t) {
    return new I14(t, !1);
}
const Q15 = r23(3);
var U13 = {
    draw (t, n) {
        const i = .59436 * r23(n + h26(n / 28, .75)), e = i / 2, s = e * Q15;
        t.moveTo(0, i), t.lineTo(0, -i), t.moveTo(-s, -e), t.lineTo(s, e), t.moveTo(-s, e), t.lineTo(s, -e);
    }
}, Z17 = {
    draw (t, n) {
        const i = r23(n / l21);
        t.moveTo(i, 0), t.arc(0, 0, i, 0, u21);
    }
}, tt8 = {
    draw (t, n) {
        const i = r23(n / 5) / 2;
        t.moveTo(-3 * i, -i), t.lineTo(-i, -i), t.lineTo(-i, -3 * i), t.lineTo(i, -3 * i), t.lineTo(i, -i), t.lineTo(3 * i, -i), t.lineTo(3 * i, i), t.lineTo(i, i), t.lineTo(i, 3 * i), t.lineTo(-i, 3 * i), t.lineTo(-i, i), t.lineTo(-3 * i, i), t.closePath();
    }
};
const nt7 = r23(1 / 3), it7 = 2 * nt7;
var et5 = {
    draw (t, n) {
        const i = r23(n / it7), e = i * nt7;
        t.moveTo(0, -i), t.lineTo(e, 0), t.lineTo(0, i), t.lineTo(-e, 0), t.closePath();
    }
}, st6 = {
    draw (t, n) {
        const i = .62625 * r23(n);
        t.moveTo(0, -i), t.lineTo(i, 0), t.lineTo(0, i), t.lineTo(-i, 0), t.closePath();
    }
}, ot7 = {
    draw (t, n) {
        const i = .87559 * r23(n - h26(n / 7, 2));
        t.moveTo(-i, 0), t.lineTo(i, 0), t.moveTo(0, i), t.lineTo(0, -i);
    }
}, ht7 = {
    draw (t, n) {
        const i = r23(n), e = -i / 2;
        t.rect(e, e, i, i);
    }
}, _t3 = {
    draw (t, n) {
        const i = .4431 * r23(n);
        t.moveTo(i, i), t.lineTo(i, -i), t.lineTo(-i, -i), t.lineTo(-i, i), t.closePath();
    }
};
const rt7 = _14(l21 / 10) / _14(7 * l21 / 10), at6 = _14(u21 / 10) * rt7, lt5 = -s26(u21 / 10) * rt7;
var ct4 = {
    draw (t, n) {
        const i = r23(.8908130915292852 * n), e = at6 * i, o = lt5 * i;
        t.moveTo(0, -i), t.lineTo(e, o);
        for(let n = 1; n < 5; ++n){
            const h = u21 * n / 5, r = s26(h), a = _14(h);
            t.lineTo(a * i, -r * i), t.lineTo(r * e - a * o, a * e + r * o);
        }
        t.closePath();
    }
};
const ut5 = r23(3);
var ft5 = {
    draw (t, n) {
        const i = -r23(n / (3 * ut5));
        t.moveTo(0, 2 * i), t.lineTo(-ut5 * i, -i), t.lineTo(ut5 * i, -i), t.closePath();
    }
};
const yt3 = r23(3);
var xt3 = {
    draw (t, n) {
        const i = .6824 * r23(n), e = i / 2, s = i * yt3 / 2;
        t.moveTo(0, -i), t.lineTo(s, e), t.lineTo(-s, e), t.closePath();
    }
};
const pt3 = -.5, vt5 = r23(3) / 2, dt3 = 1 / r23(12), Tt3 = 3 * (dt3 / 2 + 1);
var gt4 = {
    draw (t, n) {
        const i = r23(n / Tt3), e = i / 2, s = i * dt3, o = e, h = i * dt3 + i, _ = -o, a = h;
        t.moveTo(e, s), t.lineTo(o, h), t.lineTo(_, a), t.lineTo(pt3 * e - vt5 * s, vt5 * e + pt3 * s), t.lineTo(pt3 * o - vt5 * h, vt5 * o + pt3 * h), t.lineTo(pt3 * _ - vt5 * a, vt5 * _ + pt3 * a), t.lineTo(pt3 * e + vt5 * s, pt3 * s - vt5 * e), t.lineTo(pt3 * o + vt5 * h, pt3 * h - vt5 * o), t.lineTo(pt3 * _ + vt5 * a, pt3 * a - vt5 * _), t.closePath();
    }
}, mt4 = {
    draw (t, n) {
        const i = .6189 * r23(n - h26(n / 6, 1.7));
        t.moveTo(-i, -i), t.lineTo(i, i), t.moveTo(-i, i), t.lineTo(i, -i);
    }
};
const bt3 = [
    Z17,
    tt8,
    et5,
    ht7,
    ct4,
    ft5,
    gt4
], wt3 = [
    Z17,
    ot7,
    mt4,
    xt3,
    U13,
    _t3,
    st6
];
function Nt3() {}
function St2(t, n, i) {
    t._context.bezierCurveTo((2 * t._x0 + t._x1) / 3, (2 * t._y0 + t._y1) / 3, (t._x0 + 2 * t._x1) / 3, (t._y0 + 2 * t._y1) / 3, (t._x0 + 4 * t._x1 + n) / 6, (t._y0 + 4 * t._y1 + i) / 6);
}
function Et3(t) {
    this._context = t;
}
function At3(t) {
    return new Et3(t);
}
function Mt2(t) {
    this._context = t;
}
function Pt1(t) {
    return new Mt2(t);
}
function Ct2(t) {
    this._context = t;
}
function Ot1(t) {
    return new Ct2(t);
}
function Rt2(t, n) {
    this._basis = new Et3(t), this._beta = n;
}
Et3.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 3:
                St2(this, this._x1, this._y1);
            case 2:
                this._context.lineTo(this._x1, this._y1);
        }
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
            default:
                St2(this, t, n);
        }
        this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = n;
    }
}, Mt2.prototype = {
    areaStart: Nt3,
    areaEnd: Nt3,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 1:
                this._context.moveTo(this._x2, this._y2), this._context.closePath();
                break;
            case 2:
                this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
                break;
            case 3:
                this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        }
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._x2 = t, this._y2 = n;
                break;
            case 1:
                this._point = 2, this._x3 = t, this._y3 = n;
                break;
            case 2:
                this._point = 3, this._x4 = t, this._y4 = n, this._context.moveTo((this._x0 + 4 * this._x1 + t) / 6, (this._y0 + 4 * this._y1 + n) / 6);
                break;
            default:
                St2(this, t, n);
        }
        this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = n;
    }
}, Ct2.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
    },
    lineEnd: function() {
        (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                var i = (this._x0 + 4 * this._x1 + t) / 6, e = (this._y0 + 4 * this._y1 + n) / 6;
                this._line ? this._context.lineTo(i, e) : this._context.moveTo(i, e);
                break;
            case 3:
                this._point = 4;
            default:
                St2(this, t, n);
        }
        this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = n;
    }
}, Rt2.prototype = {
    lineStart: function() {
        this._x = [], this._y = [], this._basis.lineStart();
    },
    lineEnd: function() {
        var t = this._x, n = this._y, i = t.length - 1;
        if (i > 0) for(var e, s = t[0], o = n[0], h = t[i] - s, _ = n[i] - o, r = -1; ++r <= i;)e = r / i, this._basis.point(this._beta * t[r] + (1 - this._beta) * (s + e * h), this._beta * n[r] + (1 - this._beta) * (o + e * _));
        this._x = this._y = null, this._basis.lineEnd();
    },
    point: function(t, n) {
        this._x.push(+t), this._y.push(+n);
    }
};
var zt2 = function t(n) {
    function i(t) {
        return 1 === n ? new Et3(t) : new Rt2(t, n);
    }
    return i.beta = function(n) {
        return t(+n);
    }, i;
}(.85);
function Xt2(t, n, i) {
    t._context.bezierCurveTo(t._x1 + t._k * (t._x2 - t._x0), t._y1 + t._k * (t._y2 - t._y0), t._x2 + t._k * (t._x1 - n), t._y2 + t._k * (t._y1 - i), t._x2, t._y2);
}
function Yt(t, n) {
    this._context = t, this._k = (1 - n) / 6;
}
Yt.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                Xt2(this, this._x1, this._y1);
        }
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                break;
            case 1:
                this._point = 2, this._x1 = t, this._y1 = n;
                break;
            case 2:
                this._point = 3;
            default:
                Xt2(this, t, n);
        }
        this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = n;
    }
};
var Bt1 = function t(n) {
    function i(t) {
        return new Yt(t, n);
    }
    return i.tension = function(n) {
        return t(+n);
    }, i;
}(0);
function qt4(t, n) {
    this._context = t, this._k = (1 - n) / 6;
}
qt4.prototype = {
    areaStart: Nt3,
    areaEnd: Nt3,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 1:
                this._context.moveTo(this._x3, this._y3), this._context.closePath();
                break;
            case 2:
                this._context.lineTo(this._x3, this._y3), this._context.closePath();
                break;
            case 3:
                this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        }
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._x3 = t, this._y3 = n;
                break;
            case 1:
                this._point = 2, this._context.moveTo(this._x4 = t, this._y4 = n);
                break;
            case 2:
                this._point = 3, this._x5 = t, this._y5 = n;
                break;
            default:
                Xt2(this, t, n);
        }
        this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = n;
    }
};
var Dt3 = function t(n) {
    function i(t) {
        return new qt4(t, n);
    }
    return i.tension = function(n) {
        return t(+n);
    }, i;
}(0);
function It2(t, n) {
    this._context = t, this._k = (1 - n) / 6;
}
It2.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
    },
    lineEnd: function() {
        (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
                break;
            case 3:
                this._point = 4;
            default:
                Xt2(this, t, n);
        }
        this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = n;
    }
};
var jt3 = function t(n) {
    function i(t) {
        return new It2(t, n);
    }
    return i.tension = function(n) {
        return t(+n);
    }, i;
}(0);
function Lt2(t, n, i) {
    var e = t._x1, s = t._y1, o = t._x2, h = t._y2;
    if (t._l01_a > 1e-12) {
        var _ = 2 * t._l01_2a + 3 * t._l01_a * t._l12_a + t._l12_2a, r = 3 * t._l01_a * (t._l01_a + t._l12_a);
        e = (e * _ - t._x0 * t._l12_2a + t._x2 * t._l01_2a) / r, s = (s * _ - t._y0 * t._l12_2a + t._y2 * t._l01_2a) / r;
    }
    if (t._l23_a > 1e-12) {
        var l = 2 * t._l23_2a + 3 * t._l23_a * t._l12_a + t._l12_2a, c = 3 * t._l23_a * (t._l23_a + t._l12_a);
        o = (o * l + t._x1 * t._l23_2a - n * t._l12_2a) / c, h = (h * l + t._y1 * t._l23_2a - i * t._l12_2a) / c;
    }
    t._context.bezierCurveTo(e, s, o, h, t._x2, t._y2);
}
function Wt2(t, n) {
    this._context = t, this._alpha = n;
}
Wt2.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                this.point(this._x2, this._y2);
        }
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        if (t = +t, n = +n, this._point) {
            var i = this._x2 - t, e = this._y2 - n;
            this._l23_a = Math.sqrt(this._l23_2a = Math.pow(i * i + e * e, this._alpha));
        }
        switch(this._point){
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
            default:
                Lt2(this, t, n);
        }
        this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = n;
    }
};
var Vt2 = function t(n) {
    function i(t) {
        return n ? new Wt2(t, n) : new Yt(t, 0);
    }
    return i.alpha = function(n) {
        return t(+n);
    }, i;
}(.5);
function $t1(t, n) {
    this._context = t, this._alpha = n;
}
$t1.prototype = {
    areaStart: Nt3,
    areaEnd: Nt3,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 1:
                this._context.moveTo(this._x3, this._y3), this._context.closePath();
                break;
            case 2:
                this._context.lineTo(this._x3, this._y3), this._context.closePath();
                break;
            case 3:
                this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        }
    },
    point: function(t, n) {
        if (t = +t, n = +n, this._point) {
            var i = this._x2 - t, e = this._y2 - n;
            this._l23_a = Math.sqrt(this._l23_2a = Math.pow(i * i + e * e, this._alpha));
        }
        switch(this._point){
            case 0:
                this._point = 1, this._x3 = t, this._y3 = n;
                break;
            case 1:
                this._point = 2, this._context.moveTo(this._x4 = t, this._y4 = n);
                break;
            case 2:
                this._point = 3, this._x5 = t, this._y5 = n;
                break;
            default:
                Lt2(this, t, n);
        }
        this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = n;
    }
};
var Ft2 = function t(n) {
    function i(t) {
        return n ? new $t1(t, n) : new qt4(t, 0);
    }
    return i.alpha = function(n) {
        return t(+n);
    }, i;
}(.5);
function Gt2(t, n) {
    this._context = t, this._alpha = n;
}
Gt2.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
        (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        if (t = +t, n = +n, this._point) {
            var i = this._x2 - t, e = this._y2 - n;
            this._l23_a = Math.sqrt(this._l23_2a = Math.pow(i * i + e * e, this._alpha));
        }
        switch(this._point){
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
                break;
            case 3:
                this._point = 4;
            default:
                Lt2(this, t, n);
        }
        this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = n;
    }
};
var Ht2 = function t(n) {
    function i(t) {
        return n ? new Gt2(t, n) : new It2(t, 0);
    }
    return i.alpha = function(n) {
        return t(+n);
    }, i;
}(.5);
function Jt(t) {
    this._context = t;
}
function Kt2(t) {
    return new Jt(t);
}
function Qt2(t) {
    return t < 0 ? -1 : 1;
}
function Ut2(t, n, i) {
    var e = t._x1 - t._x0, s = n - t._x1, o = (t._y1 - t._y0) / (e || s < 0 && -0), h = (i - t._y1) / (s || e < 0 && -0), _ = (o * s + h * e) / (e + s);
    return (Qt2(o) + Qt2(h)) * Math.min(Math.abs(o), Math.abs(h), .5 * Math.abs(_)) || 0;
}
function Zt2(t, n) {
    var i = t._x1 - t._x0;
    return i ? (3 * (t._y1 - t._y0) / i - n) / 2 : n;
}
function tn4(t, n, i) {
    var e = t._x0, s = t._y0, o = t._x1, h = t._y1, _ = (o - e) / 3;
    t._context.bezierCurveTo(e + _, s + _ * n, o - _, h - _ * i, o, h);
}
function nn4(t) {
    this._context = t;
}
function en3(t) {
    this._context = new sn3(t);
}
function sn3(t) {
    this._context = t;
}
function on3(t) {
    return new nn4(t);
}
function hn3(t) {
    return new en3(t);
}
function _n1(t) {
    this._context = t;
}
function rn4(t) {
    var n, i, e = t.length - 1, s = new Array(e), o = new Array(e), h = new Array(e);
    for(s[0] = 0, o[0] = 2, h[0] = t[0] + 2 * t[1], n = 1; n < e - 1; ++n)s[n] = 1, o[n] = 4, h[n] = 4 * t[n] + 2 * t[n + 1];
    for(s[e - 1] = 2, o[e - 1] = 7, h[e - 1] = 8 * t[e - 1] + t[e], n = 1; n < e; ++n)i = s[n] / o[n - 1], o[n] -= i, h[n] -= i * h[n - 1];
    for(s[e - 1] = h[e - 1] / o[e - 1], n = e - 2; n >= 0; --n)s[n] = (h[n] - s[n + 1]) / o[n];
    for(o[e - 1] = (t[e] + s[e - 1]) / 2, n = 0; n < e - 1; ++n)o[n] = 2 * t[n + 1] - s[n + 1];
    return [
        s,
        o
    ];
}
function an3(t) {
    return new _n1(t);
}
function ln3(t, n) {
    this._context = t, this._t = n;
}
function cn3(t) {
    return new ln3(t, .5);
}
function un4(t) {
    return new ln3(t, 0);
}
function fn3(t) {
    return new ln3(t, 1);
}
Jt.prototype = {
    areaStart: Nt3,
    areaEnd: Nt3,
    lineStart: function() {
        this._point = 0;
    },
    lineEnd: function() {
        this._point && this._context.closePath();
    },
    point: function(t, n) {
        t = +t, n = +n, this._point ? this._context.lineTo(t, n) : (this._point = 1, this._context.moveTo(t, n));
    }
}, nn4.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break;
            case 3:
                tn4(this, this._t0, Zt2(this, this._t0));
        }
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line;
    },
    point: function(t, n) {
        var i = NaN;
        if (n = +n, (t = +t) !== this._x1 || n !== this._y1) {
            switch(this._point){
                case 0:
                    this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                    break;
                case 1:
                    this._point = 2;
                    break;
                case 2:
                    this._point = 3, tn4(this, Zt2(this, i = Ut2(this, t, n)), i);
                    break;
                default:
                    tn4(this, this._t0, i = Ut2(this, t, n));
            }
            this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = n, this._t0 = i;
        }
    }
}, (en3.prototype = Object.create(nn4.prototype)).point = function(t, n) {
    nn4.prototype.point.call(this, n, t);
}, sn3.prototype = {
    moveTo: function(t, n) {
        this._context.moveTo(n, t);
    },
    closePath: function() {
        this._context.closePath();
    },
    lineTo: function(t, n) {
        this._context.lineTo(n, t);
    },
    bezierCurveTo: function(t, n, i, e, s, o) {
        this._context.bezierCurveTo(n, t, e, i, o, s);
    }
}, _n1.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x = [], this._y = [];
    },
    lineEnd: function() {
        var t = this._x, n = this._y, i = t.length;
        if (i) if (this._line ? this._context.lineTo(t[0], n[0]) : this._context.moveTo(t[0], n[0]), 2 === i) this._context.lineTo(t[1], n[1]);
        else for(var e = rn4(t), s = rn4(n), o = 0, h = 1; h < i; ++o, ++h)this._context.bezierCurveTo(e[0][o], s[0][o], e[1][o], s[1][o], t[h], n[h]);
        (this._line || 0 !== this._line && 1 === i) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
    },
    point: function(t, n) {
        this._x.push(+t), this._y.push(+n);
    }
}, ln3.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x = this._y = NaN, this._point = 0;
    },
    lineEnd: function() {
        0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
    },
    point: function(t, n) {
        switch(t = +t, n = +n, this._point){
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, n) : this._context.moveTo(t, n);
                break;
            case 1:
                this._point = 2;
            default:
                if (this._t <= 0) this._context.lineTo(this._x, n), this._context.lineTo(t, n);
                else {
                    var i = this._x * (1 - this._t) + t * this._t;
                    this._context.lineTo(i, this._y), this._context.lineTo(i, n);
                }
        }
        this._x = t, this._y = n;
    }
};
function r24(t, n) {
    return null == t || null == n ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function o22(t, n) {
    return null == t || null == n ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function e21(t) {
    let n, e, i;
    function u(t, r, o = 0, f = t.length) {
        if (o < f) {
            if (0 !== n(r, r)) return f;
            do {
                const n = o + f >>> 1;
                e(t[n], r) < 0 ? o = n + 1 : f = n;
            }while (o < f)
        }
        return o;
    }
    return 2 !== t.length ? (n = r24, e = (n, o)=>r24(t(n), o), i = (n, r)=>t(n) - r) : (n = t === r24 || t === o22 ? t : f20, e = t, i = t), {
        left: u,
        center: function(t, n, r = 0, o = t.length) {
            const e = u(t, n, r, o - 1);
            return e > r && i(t[e - 1], n) > -i(t[e], n) ? e - 1 : e;
        },
        right: function(t, r, o = 0, f = t.length) {
            if (o < f) {
                if (0 !== n(r, r)) return f;
                do {
                    const n = o + f >>> 1;
                    e(t[n], r) <= 0 ? o = n + 1 : f = n;
                }while (o < f)
            }
            return o;
        }
    };
}
function f20() {
    return 0;
}
function i26(t) {
    return null === t ? NaN : +t;
}
const l22 = e21(r24), a17 = l22.right, c21 = l22.left, s27 = e21(i26).center;
d18(v21), d18(function(t) {
    const n = v21(t);
    return (t, r, o, e, f)=>{
        n(t, r, (o <<= 2) + 0, (e <<= 2) + 0, f <<= 2), n(t, r, o + 1, e + 1, f), n(t, r, o + 2, e + 2, f), n(t, r, o + 3, e + 3, f);
    };
});
function d18(t) {
    return function(n, r, o = r) {
        if (!((r = +r) >= 0)) throw new RangeError("invalid rx");
        if (!((o = +o) >= 0)) throw new RangeError("invalid ry");
        let { data: e, width: f, height: i } = n;
        if (!((f = Math.floor(f)) >= 0)) throw new RangeError("invalid width");
        if (!((i = Math.floor(void 0 !== i ? i : e.length / f)) >= 0)) throw new RangeError("invalid height");
        if (!f || !i || !r && !o) return n;
        const u = r && t(r), l = o && t(o), a = e.slice();
        return u && l ? (M20(u, a, e, f, i), M20(u, e, a, f, i), M20(u, a, e, f, i), m20(l, e, a, f, i), m20(l, a, e, f, i), m20(l, e, a, f, i)) : u ? (M20(u, e, a, f, i), M20(u, a, e, f, i), M20(u, e, a, f, i)) : l && (m20(l, e, a, f, i), m20(l, a, e, f, i), m20(l, e, a, f, i)), n;
    };
}
function M20(t, n, r, o, e) {
    for(let f = 0, i = o * e; f < i;)t(n, r, f, f += o, 1);
}
function m20(t, n, r, o, e) {
    for(let f = 0, i = o * e; f < o; ++f)t(n, r, f, f + i, o);
}
function v21(t) {
    const n = Math.floor(t);
    if (n === t) return function(t) {
        const n = 2 * t + 1;
        return (r, o, e, f, i)=>{
            if (!((f -= i) >= e)) return;
            let u = t * o[e];
            const l = i * t;
            for(let t = e, n = e + l; t < n; t += i)u += o[Math.min(f, t)];
            for(let t = e, a = f; t <= a; t += i)u += o[Math.min(f, t + l)], r[t] = u / n, u -= o[Math.max(e, t - l)];
        };
    }(t);
    const r = t - n, o = 2 * t + 1;
    return (t, e, f, i, u)=>{
        if (!((i -= u) >= f)) return;
        let l = n * e[f];
        const a = u * n, c = a + u;
        for(let t = f, n = f + a; t < n; t += u)l += e[Math.min(i, t)];
        for(let n = f, s = i; n <= s; n += u)l += e[Math.min(i, n + a)], t[n] = (l + r * (e[Math.max(f, n - c)] + e[Math.min(i, n + c)])) / o, l -= e[Math.max(f, n - a)];
    };
}
Array.prototype.slice;
var X18 = Math.sqrt(50), Y17 = Math.sqrt(10), Z18 = Math.sqrt(2);
function nt8(t, n, r) {
    var o = Math.abs(n - t) / Math.max(0, r), e = Math.pow(10, Math.floor(Math.log(o) / Math.LN10)), f = o / e;
    return f >= X18 ? e *= 10 : f >= Y17 ? e *= 5 : f >= Z18 && (e *= 2), n < t ? -e : e;
}
qt5(Math.random);
function qt5(t) {
    return function(n, r = 0, o = n.length) {
        let e = o - (r = +r);
        for(; e;){
            const o = t() * e-- | 0, f = n[e + r];
            n[e + r] = n[o + r], n[o + r] = f;
        }
        return n;
    };
}
const n24 = new Date, s28 = new Date;
function r25(e, t, a, o) {
    function l(t) {
        return e(t = 0 === arguments.length ? new Date : new Date(+t)), t;
    }
    return l.floor = (t)=>(e(t = new Date(+t)), t), l.ceil = (n)=>(e(n = new Date(n - 1)), t(n, 1), e(n), n), l.round = (e)=>{
        const t = l(e), n = l.ceil(e);
        return e - t < n - e ? t : n;
    }, l.offset = (e, n)=>(t(e = new Date(+e), null == n ? 1 : Math.floor(n)), e), l.range = (n, s, r)=>{
        const a = [];
        if (n = l.ceil(n), r = null == r ? 1 : Math.floor(r), !(n < s && r > 0)) return a;
        let o;
        do {
            a.push(o = new Date(+n)), t(n, r), e(n);
        }while (o < n && n < s)
        return a;
    }, l.filter = (n)=>r25((t)=>{
            if (t >= t) for(; e(t), !n(t);)t.setTime(t - 1);
        }, (e, s)=>{
            if (e >= e) if (s < 0) for(; ++s <= 0;)for(; t(e, -1), !n(e););
            else for(; --s >= 0;)for(; t(e, 1), !n(e););
        }), a && (l.count = (t, r)=>(n24.setTime(+t), s28.setTime(+r), e(n24), e(s28), Math.floor(a(n24, s28))), l.every = (e)=>(e = Math.floor(e), isFinite(e) && e > 0 ? e > 1 ? l.filter(o ? (t)=>o(t) % e == 0 : (t)=>l.count(0, t) % e == 0) : l : null)), l;
}
const a18 = r25(()=>{}, (e, t)=>{
    e.setTime(+e + t);
}, (e, t)=>t - e);
a18.every = (e)=>(e = Math.floor(e), isFinite(e) && e > 0 ? e > 1 ? r25((t)=>{
        t.setTime(Math.floor(t / e) * e);
    }, (t, n)=>{
        t.setTime(+t + n * e);
    }, (t, n)=>(n - t) / e) : a18 : null);
const o23 = a18.range, l23 = 1e3, g19 = 6e4, u22 = 36e5, i27 = 864e5, C16 = r25((e)=>{
    e.setTime(e - e.getMilliseconds());
}, (e, t)=>{
    e.setTime(+e + t * l23);
}, (e, t)=>(t - e) / l23, (e)=>e.getUTCSeconds()), U14 = C16.range, M21 = r25((e)=>{
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * l23);
}, (e, t)=>{
    e.setTime(+e + t * g19);
}, (e, t)=>(t - e) / g19, (e)=>e.getMinutes()), h27 = M21.range, m21 = r25((e)=>{
    e.setUTCSeconds(0, 0);
}, (e, t)=>{
    e.setTime(+e + t * g19);
}, (e, t)=>(t - e) / g19, (e)=>e.getUTCMinutes()), D17 = m21.range, F17 = r25((e)=>{
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * l23 - e.getMinutes() * g19);
}, (e, t)=>{
    e.setTime(+e + t * u22);
}, (e, t)=>(t - e) / u22, (e)=>e.getHours()), Y18 = F17.range, d19 = r25((e)=>{
    e.setUTCMinutes(0, 0, 0);
}, (e, t)=>{
    e.setTime(+e + t * u22);
}, (e, t)=>(t - e) / u22, (e)=>e.getUTCHours()), H19 = d19.range, y20 = r25((e)=>e.setHours(0, 0, 0, 0), (e, t)=>e.setDate(e.getDate() + t), (e, t)=>(t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * g19) / i27, (e)=>e.getDate() - 1), w20 = y20.range, v22 = r25((e)=>{
    e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCDate(e.getUTCDate() + t);
}, (e, t)=>(t - e) / i27, (e)=>e.getUTCDate() - 1), S14 = v22.range, p20 = r25((e)=>{
    e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCDate(e.getUTCDate() + t);
}, (e, t)=>(t - e) / i27, (e)=>Math.floor(e / i27)), k14 = p20.range;
function z18(e) {
    return r25((t)=>{
        t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
    }, (e, t)=>{
        e.setDate(e.getDate() + 7 * t);
    }, (e, t)=>(t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 6048e5);
}
const O14 = z18(0), W16 = z18(1), x16 = z18(2), b18 = z18(3), j16 = z18(4), q17 = z18(5), A18 = z18(6), B15 = O14.range, E15 = W16.range, G19 = x16.range, I15 = b18.range, J19 = j16.range, K19 = q17.range, L17 = A18.range;
function N16(e) {
    return r25((t)=>{
        t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
    }, (e, t)=>{
        e.setUTCDate(e.getUTCDate() + 7 * t);
    }, (e, t)=>(t - e) / 6048e5);
}
const P17 = N16(0), Q16 = N16(1), R15 = N16(2), V16 = N16(3), X19 = N16(4), Z19 = N16(5), $21 = N16(6), _15 = P17.range, ee4 = Q16.range, te5 = R15.range, ne5 = V16.range, se5 = X19.range, re5 = Z19.range, ae6 = $21.range, oe6 = r25((e)=>{
    e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setMonth(e.getMonth() + t);
}, (e, t)=>t.getMonth() - e.getMonth() + 12 * (t.getFullYear() - e.getFullYear()), (e)=>e.getMonth()), le4 = oe6.range, ge5 = r25((e)=>{
    e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t)=>t.getUTCMonth() - e.getUTCMonth() + 12 * (t.getUTCFullYear() - e.getUTCFullYear()), (e)=>e.getUTCMonth()), ue5 = ge5.range, ie5 = r25((e)=>{
    e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setFullYear(e.getFullYear() + t);
}, (e, t)=>t.getFullYear() - e.getFullYear(), (e)=>e.getFullYear());
ie5.every = (e)=>isFinite(e = Math.floor(e)) && e > 0 ? r25((t)=>{
        t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
    }, (t, n)=>{
        t.setFullYear(t.getFullYear() + n * e);
    }) : null;
const Te3 = ie5.range, ce5 = r25((e)=>{
    e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t)=>t.getUTCFullYear() - e.getUTCFullYear(), (e)=>e.getUTCFullYear());
ce5.every = (e)=>isFinite(e = Math.floor(e)) && e > 0 ? r25((t)=>{
        t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
    }, (t, n)=>{
        t.setUTCFullYear(t.getUTCFullYear() + n * e);
    }) : null;
ce5.range;
function Ce3(n, s, r, o, U, M) {
    const h = [
        [
            C16,
            1,
            1e3
        ],
        [
            C16,
            5,
            5e3
        ],
        [
            C16,
            15,
            15e3
        ],
        [
            C16,
            30,
            3e4
        ],
        [
            M,
            1,
            6e4
        ],
        [
            M,
            5,
            3e5
        ],
        [
            M,
            15,
            9e5
        ],
        [
            M,
            30,
            18e5
        ],
        [
            U,
            1,
            36e5
        ],
        [
            U,
            3,
            108e5
        ],
        [
            U,
            6,
            216e5
        ],
        [
            U,
            12,
            432e5
        ],
        [
            o,
            1,
            864e5
        ],
        [
            o,
            2,
            1728e5
        ],
        [
            r,
            1,
            6048e5
        ],
        [
            s,
            1,
            2592e6
        ],
        [
            s,
            3,
            7776e6
        ],
        [
            n,
            1,
            31536e6
        ]
    ];
    function m(s, r, o) {
        const l = Math.abs(r - s) / o, g = e21(([, , e])=>e).right(h, l);
        if (g === h.length) return n.every(nt8(s / 31536e6, r / 31536e6, o));
        if (0 === g) return a18.every(Math.max(nt8(s, r, o), 1));
        const [u, i] = h[l / h[g - 1][2] < h[g][2] / l ? g - 1 : g];
        return u.every(i);
    }
    return [
        function(e, t, n) {
            const s = t < e;
            s && ([e, t] = [
                t,
                e
            ]);
            const r = n && "function" == typeof n.range ? n : m(e, t, n), a = r ? r.range(e, +t + 1) : [];
            return s ? a.reverse() : a;
        },
        m
    ];
}
const [Ue1, Me4] = Ce3(ce5, ge5, P17, p20, d19, m21), [he4, me5] = Ce3(ie5, oe6, O14, y20, F17, M21);
function l24(n) {
    if (0 <= n.y && n.y < 100) {
        var t = new Date(-1, n.m, n.d, n.H, n.M, n.S, n.L);
        return t.setFullYear(n.y), t;
    }
    return new Date(n.y, n.m, n.d, n.H, n.M, n.S, n.L);
}
function g20(n) {
    if (0 <= n.y && n.y < 100) {
        var t = new Date(Date.UTC(-1, n.m, n.d, n.H, n.M, n.S, n.L));
        return t.setUTCFullYear(n.y), t;
    }
    return new Date(Date.UTC(n.y, n.m, n.d, n.H, n.M, n.S, n.L));
}
function s29(n, t, e) {
    return {
        y: n,
        m: t,
        d: e,
        H: 0,
        M: 0,
        S: 0,
        L: 0
    };
}
function h28(t) {
    var e = t.dateTime, r = t.date, o = t.time, c = t.periods, a = t.days, h = t.shortDays, y = t.months, v = t.shortMonths, d = p21(c), m = S15(c), D = p21(a), M = S15(a), T = p21(h), U = S15(h), x = p21(y), w = S15(y), un = p21(v), pn = S15(v), qn = {
        a: function(n) {
            return h[n.getDay()];
        },
        A: function(n) {
            return a[n.getDay()];
        },
        b: function(n) {
            return v[n.getMonth()];
        },
        B: function(n) {
            return y[n.getMonth()];
        },
        c: null,
        d: $22,
        e: $22,
        f: k15,
        g: ln4,
        G: sn4,
        H: z19,
        I: E16,
        j: R16,
        L: _16,
        m: K20,
        M: nn5,
        p: function(n) {
            return c[+(n.getHours() >= 12)];
        },
        q: function(n) {
            return 1 + ~~(n.getMonth() / 3);
        },
        Q: Vn2,
        s: jn3,
        S: tn5,
        u: en4,
        U: rn5,
        V: on4,
        w: cn4,
        W: an4,
        x: null,
        X: null,
        y: fn4,
        Y: gn3,
        Z: hn4,
        "%": bn2
    }, In = {
        a: function(n) {
            return h[n.getUTCDay()];
        },
        A: function(n) {
            return a[n.getUTCDay()];
        },
        b: function(n) {
            return v[n.getUTCMonth()];
        },
        B: function(n) {
            return y[n.getUTCMonth()];
        },
        c: null,
        d: yn3,
        e: yn3,
        f: Cn2,
        g: Yn2,
        G: Zn2,
        H: vn3,
        I: dn3,
        j: mn3,
        L: Dn2,
        m: Mn3,
        M: Tn2,
        p: function(n) {
            return c[+(n.getUTCHours() >= 12)];
        },
        q: function(n) {
            return 1 + ~~(n.getUTCMonth() / 3);
        },
        Q: Vn2,
        s: jn3,
        S: Un2,
        u: xn3,
        U: wn3,
        V: Sn3,
        w: Fn3,
        W: Ln3,
        x: null,
        X: null,
        y: Hn3,
        Y: An2,
        Z: Wn2,
        "%": bn2
    }, Jn = {
        a: function(n, t, e) {
            var r = T.exec(t.slice(e));
            return r ? (n.w = U.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        A: function(n, t, e) {
            var r = D.exec(t.slice(e));
            return r ? (n.w = M.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        b: function(n, t, e) {
            var r = un.exec(t.slice(e));
            return r ? (n.m = pn.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        B: function(n, t, e) {
            var r = x.exec(t.slice(e));
            return r ? (n.m = w.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        c: function(n, t, r) {
            return On(n, e, t, r);
        },
        d: q18,
        e: q18,
        f: N17,
        g: W17,
        G: Z20,
        H: J20,
        I: J20,
        j: I16,
        L: O15,
        m: j17,
        M: Q17,
        p: function(n, t, e) {
            var r = d.exec(t.slice(e));
            return r ? (n.p = m.get(r[0].toLowerCase()), e + r[0].length) : -1;
        },
        q: V17,
        Q: B16,
        s: G20,
        S: X20,
        u: L18,
        U: H20,
        V: Y19,
        w: F18,
        W: A19,
        x: function(n, t, e) {
            return On(n, r, t, e);
        },
        X: function(n, t, e) {
            return On(n, o, t, e);
        },
        y: W17,
        Y: Z20,
        Z: b19,
        "%": P18
    };
    function Qn(n, t) {
        return function(e) {
            var r, u, i, o = [], c = -1, a = 0, f = n.length;
            for(e instanceof Date || (e = new Date(+e)); ++c < f;)37 === n.charCodeAt(c) && (o.push(n.slice(a, c)), null != (u = C17[r = n.charAt(++c)]) ? r = n.charAt(++c) : u = "e" === r ? " " : "0", (i = t[r]) && (r = i(e, u)), o.push(r), a = c + 1);
            return o.push(n.slice(a, c)), o.join("");
        };
    }
    function Xn(t, e) {
        return function(r) {
            var o, c, a = s29(1900, void 0, 1);
            if (On(a, t, r += "", 0) != r.length) return null;
            if ("Q" in a) return new Date(a.Q);
            if ("s" in a) return new Date(1e3 * a.s + ("L" in a ? a.L : 0));
            if (e && !("Z" in a) && (a.Z = 0), "p" in a && (a.H = a.H % 12 + 12 * a.p), void 0 === a.m && (a.m = "q" in a ? a.q : 0), "V" in a) {
                if (a.V < 1 || a.V > 53) return null;
                "w" in a || (a.w = 1), "Z" in a ? (c = (o = g20(s29(a.y, 0, 1))).getUTCDay(), o = c > 4 || 0 === c ? V12.ceil(o) : V12(o), o = N12.offset(o, 7 * (a.V - 1)), a.y = o.getUTCFullYear(), a.m = o.getUTCMonth(), a.d = o.getUTCDate() + (a.w + 6) % 7) : (c = (o = l24(s29(a.y, 0, 1))).getDay(), o = c > 4 || 0 === c ? v18.ceil(o) : v18(o), o = D14.offset(o, 7 * (a.V - 1)), a.y = o.getFullYear(), a.m = o.getMonth(), a.d = o.getDate() + (a.w + 6) % 7);
            } else ("W" in a || "U" in a) && ("w" in a || (a.w = "u" in a ? a.u % 7 : "W" in a ? 1 : 0), c = "Z" in a ? g20(s29(a.y, 0, 1)).getUTCDay() : l24(s29(a.y, 0, 1)).getDay(), a.m = 0, a.d = "W" in a ? (a.w + 6) % 7 + 7 * a.W - (c + 5) % 7 : a.w + 7 * a.U - (c + 6) % 7);
            return "Z" in a ? (a.H += a.Z / 100 | 0, a.M += a.Z % 100, g20(a)) : l24(a);
        };
    }
    function On(n, t, e, r) {
        for(var u, i, o = 0, c = t.length, a = e.length; o < c;){
            if (r >= a) return -1;
            if (37 === (u = t.charCodeAt(o++))) {
                if (u = t.charAt(o++), !(i = Jn[u in C17 ? t.charAt(o++) : u]) || (r = i(n, e, r)) < 0) return -1;
            } else if (u != e.charCodeAt(r++)) return -1;
        }
        return r;
    }
    return qn.x = Qn(r, qn), qn.X = Qn(o, qn), qn.c = Qn(e, qn), In.x = Qn(r, In), In.X = Qn(o, In), In.c = Qn(e, In), {
        format: function(n) {
            var t = Qn(n += "", qn);
            return t.toString = function() {
                return n;
            }, t;
        },
        parse: function(n) {
            var t = Xn(n += "", !1);
            return t.toString = function() {
                return n;
            }, t;
        },
        utcFormat: function(n) {
            var t = Qn(n += "", In);
            return t.toString = function() {
                return n;
            }, t;
        },
        utcParse: function(n) {
            var t = Xn(n += "", !0);
            return t.toString = function() {
                return n;
            }, t;
        }
    };
}
var y21, v23, d20, m22, D18, C17 = {
    "-": "",
    _: " ",
    0: "0"
}, M22 = /^\s*\d+/, T14 = /^%/, U15 = /[\\^$*+?|[\]().{}]/g;
function x17(n, t, e) {
    var r = n < 0 ? "-" : "", u = (r ? -n : n) + "", i = u.length;
    return r + (i < e ? new Array(e - i + 1).join(t) + u : u);
}
function w21(n) {
    return n.replace(U15, "\\$&");
}
function p21(n) {
    return new RegExp("^(?:" + n.map(w21).join("|") + ")", "i");
}
function S15(n) {
    return new Map(n.map((n, t)=>[
            n.toLowerCase(),
            t
        ]));
}
function F18(n, t, e) {
    var r = M22.exec(t.slice(e, e + 1));
    return r ? (n.w = +r[0], e + r[0].length) : -1;
}
function L18(n, t, e) {
    var r = M22.exec(t.slice(e, e + 1));
    return r ? (n.u = +r[0], e + r[0].length) : -1;
}
function H20(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.U = +r[0], e + r[0].length) : -1;
}
function Y19(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.V = +r[0], e + r[0].length) : -1;
}
function A19(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.W = +r[0], e + r[0].length) : -1;
}
function Z20(n, t, e) {
    var r = M22.exec(t.slice(e, e + 4));
    return r ? (n.y = +r[0], e + r[0].length) : -1;
}
function W17(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), e + r[0].length) : -1;
}
function b19(n, t, e) {
    var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(e, e + 6));
    return r ? (n.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), e + r[0].length) : -1;
}
function V17(n, t, e) {
    var r = M22.exec(t.slice(e, e + 1));
    return r ? (n.q = 3 * r[0] - 3, e + r[0].length) : -1;
}
function j17(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.m = r[0] - 1, e + r[0].length) : -1;
}
function q18(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.d = +r[0], e + r[0].length) : -1;
}
function I16(n, t, e) {
    var r = M22.exec(t.slice(e, e + 3));
    return r ? (n.m = 0, n.d = +r[0], e + r[0].length) : -1;
}
function J20(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.H = +r[0], e + r[0].length) : -1;
}
function Q17(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.M = +r[0], e + r[0].length) : -1;
}
function X20(n, t, e) {
    var r = M22.exec(t.slice(e, e + 2));
    return r ? (n.S = +r[0], e + r[0].length) : -1;
}
function O15(n, t, e) {
    var r = M22.exec(t.slice(e, e + 3));
    return r ? (n.L = +r[0], e + r[0].length) : -1;
}
function N17(n, t, e) {
    var r = M22.exec(t.slice(e, e + 6));
    return r ? (n.L = Math.floor(r[0] / 1e3), e + r[0].length) : -1;
}
function P18(n, t, e) {
    var r = T14.exec(t.slice(e, e + 1));
    return r ? e + r[0].length : -1;
}
function B16(n, t, e) {
    var r = M22.exec(t.slice(e));
    return r ? (n.Q = +r[0], e + r[0].length) : -1;
}
function G20(n, t, e) {
    var r = M22.exec(t.slice(e));
    return r ? (n.s = +r[0], e + r[0].length) : -1;
}
function $22(n, t) {
    return x17(n.getDate(), t, 2);
}
function z19(n, t) {
    return x17(n.getHours(), t, 2);
}
function E16(n, t) {
    return x17(n.getHours() % 12 || 12, t, 2);
}
function R16(e, r) {
    return x17(1 + D14.count(B11(e), e), r, 3);
}
function _16(n, t) {
    return x17(n.getMilliseconds(), t, 3);
}
function k15(n, t) {
    return _16(n, t) + "000";
}
function K20(n, t) {
    return x17(n.getMonth() + 1, t, 2);
}
function nn5(n, t) {
    return x17(n.getMinutes(), t, 2);
}
function tn5(n, t) {
    return x17(n.getSeconds(), t, 2);
}
function en4(n) {
    var t = n.getDay();
    return 0 === t ? 7 : t;
}
function rn5(n, r) {
    return x17(Y13.count(B11(n) - 1, n), r, 2);
}
function un5(n) {
    var t = n.getDay();
    return t >= 4 || 0 === t ? w16(n) : w16.ceil(n);
}
function on4(n, e) {
    return n = un5(n), x17(w16.count(B11(n), n) + (4 === B11(n).getDay()), e, 2);
}
function cn4(n) {
    return n.getDay();
}
function an4(n, e) {
    return x17(v18.count(B11(n) - 1, n), e, 2);
}
function fn4(n, t) {
    return x17(n.getFullYear() % 100, t, 2);
}
function ln4(n, t) {
    return x17((n = un5(n)).getFullYear() % 100, t, 2);
}
function gn3(n, t) {
    return x17(n.getFullYear() % 1e4, t, 4);
}
function sn4(n, t) {
    var e = n.getDay();
    return x17((n = e >= 4 || 0 === e ? w16(n) : w16.ceil(n)).getFullYear() % 1e4, t, 4);
}
function hn4(n) {
    var t = n.getTimezoneOffset();
    return (t > 0 ? "-" : (t *= -1, "+")) + x17(t / 60 | 0, "0", 2) + x17(t % 60, "0", 2);
}
function yn3(n, t) {
    return x17(n.getUTCDate(), t, 2);
}
function vn3(n, t) {
    return x17(n.getUTCHours(), t, 2);
}
function dn3(n, t) {
    return x17(n.getUTCHours() % 12 || 12, t, 2);
}
function mn3(n, t) {
    return x17(1 + N12.count(ce4(n), n), t, 3);
}
function Dn2(n, t) {
    return x17(n.getUTCMilliseconds(), t, 3);
}
function Cn2(n, t) {
    return Dn2(n, t) + "000";
}
function Mn3(n, t) {
    return x17(n.getUTCMonth() + 1, t, 2);
}
function Tn2(n, t) {
    return x17(n.getUTCMinutes(), t, 2);
}
function Un2(n, t) {
    return x17(n.getUTCSeconds(), t, 2);
}
function xn3(n) {
    var t = n.getUTCDay();
    return 0 === t ? 7 : t;
}
function wn3(n, t) {
    return x17(R12.count(ce4(n) - 1, n), t, 2);
}
function pn3(n) {
    var t = n.getUTCDay();
    return t >= 4 || 0 === t ? $17(n) : $17.ceil(n);
}
function Sn3(n, t) {
    return n = pn3(n), x17($17.count(ce4(n), n) + (4 === ce4(n).getUTCDay()), t, 2);
}
function Fn3(n) {
    return n.getUTCDay();
}
function Ln3(n, t) {
    return x17(V12.count(ce4(n) - 1, n), t, 2);
}
function Hn3(n, t) {
    return x17(n.getUTCFullYear() % 100, t, 2);
}
function Yn2(n, t) {
    return x17((n = pn3(n)).getUTCFullYear() % 100, t, 2);
}
function An2(n, t) {
    return x17(n.getUTCFullYear() % 1e4, t, 4);
}
function Zn2(n, t) {
    var e = n.getUTCDay();
    return x17((n = e >= 4 || 0 === e ? $17(n) : $17.ceil(n)).getUTCFullYear() % 1e4, t, 4);
}
function Wn2() {
    return "+0000";
}
function bn2() {
    return "%";
}
function Vn2(n) {
    return +n;
}
function jn3(n) {
    return Math.floor(+n / 1e3);
}
function qn2(n) {
    return y21 = h28(n), v23 = y21.format, d20 = y21.parse, m22 = y21.utcFormat, D18 = y21.utcParse, y21;
}
qn2({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: [
        "AM",
        "PM"
    ],
    days: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ],
    shortDays: [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
    ],
    months: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ],
    shortMonths: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ]
});
var In3 = "%Y-%m-%dT%H:%M:%S.%LZ";
Date.prototype.toISOString ? function(n) {
    return n.toISOString();
} : m22(In3);
+new Date("2000-01-01T00:00:00.000Z") ? function(n) {
    var t = new Date(n);
    return isNaN(t) ? null : t;
} : D18(In3);
function a19(t, n, e) {
    this.k = t, this.x = n, this.y = e;
}
a19.prototype = {
    constructor: a19,
    scale: function(t) {
        return 1 === t ? this : new a19(this.k * t, this.x, this.y);
    },
    translate: function(t, n) {
        return 0 === t & 0 === n ? this : new a19(this.k, this.x + this.k * t, this.y + this.k * n);
    },
    apply: function(t) {
        return [
            t[0] * this.k + this.x,
            t[1] * this.k + this.y
        ];
    },
    applyX: function(t) {
        return t * this.k + this.x;
    },
    applyY: function(t) {
        return t * this.k + this.y;
    },
    invert: function(t) {
        return [
            (t[0] - this.x) / this.k,
            (t[1] - this.y) / this.k
        ];
    },
    invertX: function(t) {
        return (t - this.x) / this.k;
    },
    invertY: function(t) {
        return (t - this.y) / this.k;
    },
    rescaleX: function(t) {
        return t.copy().domain(t.range().map(this.invertX, this).map(t.invert, t));
    },
    rescaleY: function(t) {
        return t.copy().domain(t.range().map(this.invertY, this).map(t.invert, t));
    },
    toString: function() {
        return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
    }
};
var c22 = new a19(1, 0, 0);
function l25(t) {
    for(; !t.__zoom;)if (!(t = t.parentNode)) return c22;
    return t.__zoom;
}
l25.prototype = a19.prototype;
function t18(t, n) {
    if (t instanceof Date || (t = new Date(+t)), isNaN(t)) return "function" == typeof n ? n(t) : n;
    const o = t.getUTCHours(), d = t.getUTCMinutes(), r = t.getUTCSeconds(), u = t.getUTCMilliseconds();
    return `${$ = t.getUTCFullYear(), $ < 0 ? `-${e22(-$, 6)}` : $ > 9999 ? `+${e22($, 6)}` : e22($, 4)}-${e22(t.getUTCMonth() + 1, 2)}-${e22(t.getUTCDate(), 2)}${o || d || r || u ? `T${e22(o, 2)}:${e22(d, 2)}${r || u ? `:${e22(r, 2)}${u ? `.${e22(u, 3)}` : ""}` : ""}Z` : ""}`;
    var $;
}
function e22(t, e) {
    return `${t}`.padStart(e, "0");
}
const n25 = /^(?:[-+]\d{2})?\d{4}(?:-\d{2}(?:-\d{2})?)?(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d{3})?)?(?:Z|[-+]\d{2}:?\d{2})?)?$/;
function o24(t, e) {
    return n25.test(t += "") ? new Date(t) : "function" == typeof e ? e(t) : e;
}
function r26(r, n, t, o, e) {
    for(var u = e + 1; o <= e;){
        var i = o + e >>> 1, f = r[i];
        (void 0 !== t ? t(f, n) : f - n) >= 0 ? (u = i, e = i - 1) : o = i + 1;
    }
    return u;
}
function n26(r, n, t, o, e) {
    for(var u = e + 1; o <= e;){
        var i = o + e >>> 1, f = r[i];
        (void 0 !== t ? t(f, n) : f - n) > 0 ? (u = i, e = i - 1) : o = i + 1;
    }
    return u;
}
function t19(r, n, t, o, e) {
    for(var u = o - 1; o <= e;){
        var i = o + e >>> 1, f = r[i];
        (void 0 !== t ? t(f, n) : f - n) < 0 ? (u = i, o = i + 1) : e = i - 1;
    }
    return u;
}
function o25(r, n, t, o, e) {
    for(var u = o - 1; o <= e;){
        var i = o + e >>> 1, f = r[i];
        (void 0 !== t ? t(f, n) : f - n) <= 0 ? (u = i, o = i + 1) : e = i - 1;
    }
    return u;
}
function e23(r, n, t, o, e) {
    for(; o <= e;){
        var u = o + e >>> 1, i = r[u], f = void 0 !== t ? t(i, n) : i - n;
        if (0 === f) return u;
        f <= 0 ? o = u + 1 : e = u - 1;
    }
    return -1;
}
function u23(r, n, t, o, e, u) {
    return "function" == typeof t ? u(r, n, t, void 0 === o ? 0 : 0 | o, void 0 === e ? r.length - 1 : 0 | e) : u(r, n, void 0, void 0 === t ? 0 : 0 | t, void 0 === o ? r.length - 1 : 0 | o);
}
var i28 = {
    ge: function(n, t, o, e, i) {
        return u23(n, t, o, e, i, r26);
    },
    gt: function(r, t, o, e, i) {
        return u23(r, t, o, e, i, n26);
    },
    lt: function(r, n, o, e, i) {
        return u23(r, n, o, e, i, t19);
    },
    le: function(r, n, t, e, i) {
        return u23(r, n, t, e, i, o25);
    },
    eq: function(r, n, t, o, i) {
        return u23(r, n, t, o, i, e23);
    }
}, f21 = i28.eq, v24 = i28.ge, a20 = i28.gt, c23 = i28.le, d21 = i28.lt;
var i29 = i28, r27 = function(t) {
    if (!t || 0 === t.length) return new m23(null);
    return new m23(v25(t));
};
function n27(t, i, r, n, s) {
    this.mid = t, this.left = i, this.right = r, this.leftPoints = n, this.rightPoints = s, this.count = (i ? i.count : 0) + (r ? r.count : 0) + n.length;
}
var s30 = n27.prototype;
function h29(t, i) {
    t.mid = i.mid, t.left = i.left, t.right = i.right, t.leftPoints = i.leftPoints, t.rightPoints = i.rightPoints, t.count = i.count;
}
function e24(t, i) {
    var r = v25(i);
    t.mid = r.mid, t.left = r.left, t.right = r.right, t.leftPoints = r.leftPoints, t.rightPoints = r.rightPoints, t.count = r.count;
}
function o26(t, i) {
    var r = t.intervals([]);
    r.push(i), e24(t, r);
}
function f22(t, i) {
    var r = t.intervals([]), n = r.indexOf(i);
    return n < 0 ? 0 : (r.splice(n, 1), e24(t, r), 1);
}
function u24(t, i, r) {
    for(var n = 0; n < t.length && t[n][0] <= i; ++n){
        var s = r(t[n]);
        if (s) return s;
    }
}
function l26(t, i, r) {
    for(var n = t.length - 1; n >= 0 && t[n][1] >= i; --n){
        var s = r(t[n]);
        if (s) return s;
    }
}
function g21(t, i) {
    for(var r = 0; r < t.length; ++r){
        var n = i(t[r]);
        if (n) return n;
    }
}
function c24(t, i) {
    return t - i;
}
function P19(t, i) {
    var r = t[0] - i[0];
    return r || t[1] - i[1];
}
function a21(t, i) {
    var r = t[1] - i[1];
    return r || t[0] - i[0];
}
function v25(t) {
    if (0 === t.length) return null;
    for(var i = [], r = 0; r < t.length; ++r)i.push(t[r][0], t[r][1]);
    i.sort(c24);
    var s = i[i.length >> 1], h = [], e = [], o = [];
    for(r = 0; r < t.length; ++r){
        var f = t[r];
        f[1] < s ? h.push(f) : s < f[0] ? e.push(f) : o.push(f);
    }
    var u = o, l = o.slice();
    return u.sort(P19), l.sort(a21), new n27(s, v25(h), v25(e), u, l);
}
function m23(t) {
    this.root = t;
}
s30.intervals = function(t) {
    return t.push.apply(t, this.leftPoints), this.left && this.left.intervals(t), this.right && this.right.intervals(t), t;
}, s30.insert = function(t) {
    var r = this.count - this.leftPoints.length;
    if (this.count += 1, t[1] < this.mid) this.left ? 4 * (this.left.count + 1) > 3 * (r + 1) ? o26(this, t) : this.left.insert(t) : this.left = v25([
        t
    ]);
    else if (t[0] > this.mid) this.right ? 4 * (this.right.count + 1) > 3 * (r + 1) ? o26(this, t) : this.right.insert(t) : this.right = v25([
        t
    ]);
    else {
        var n = i29.ge(this.leftPoints, t, P19), s = i29.ge(this.rightPoints, t, a21);
        this.leftPoints.splice(n, 0, t), this.rightPoints.splice(s, 0, t);
    }
}, s30.remove = function(t) {
    var r = this.count - this.leftPoints;
    if (t[1] < this.mid) return this.left ? 4 * (this.right ? this.right.count : 0) > 3 * (r - 1) ? f22(this, t) : 2 === (o = this.left.remove(t)) ? (this.left = null, this.count -= 1, 1) : (1 === o && (this.count -= 1), o) : 0;
    if (t[0] > this.mid) return this.right ? 4 * (this.left ? this.left.count : 0) > 3 * (r - 1) ? f22(this, t) : 2 === (o = this.right.remove(t)) ? (this.right = null, this.count -= 1, 1) : (1 === o && (this.count -= 1), o) : 0;
    if (1 === this.count) return this.leftPoints[0] === t ? 2 : 0;
    if (1 === this.leftPoints.length && this.leftPoints[0] === t) {
        if (this.left && this.right) {
            for(var n = this, s = this.left; s.right;)n = s, s = s.right;
            if (n === this) s.right = this.right;
            else {
                var e = this.left, o = this.right;
                n.count -= s.count, n.right = s.left, s.left = e, s.right = o;
            }
            h29(this, s), this.count = (this.left ? this.left.count : 0) + (this.right ? this.right.count : 0) + this.leftPoints.length;
        } else this.left ? h29(this, this.left) : h29(this, this.right);
        return 1;
    }
    for(e = i29.ge(this.leftPoints, t, P19); e < this.leftPoints.length && this.leftPoints[e][0] === t[0]; ++e)if (this.leftPoints[e] === t) {
        this.count -= 1, this.leftPoints.splice(e, 1);
        for(o = i29.ge(this.rightPoints, t, a21); o < this.rightPoints.length && this.rightPoints[o][1] === t[1]; ++o)if (this.rightPoints[o] === t) return this.rightPoints.splice(o, 1), 1;
    }
    return 0;
}, s30.queryPoint = function(t, i) {
    if (t < this.mid) {
        if (this.left) {
            if (r = this.left.queryPoint(t, i)) return r;
        }
        return u24(this.leftPoints, t, i);
    }
    if (t > this.mid) {
        var r;
        if (this.right) {
            if (r = this.right.queryPoint(t, i)) return r;
        }
        return l26(this.rightPoints, t, i);
    }
    return g21(this.leftPoints, i);
}, s30.queryInterval = function(t, i, r) {
    var n;
    if (t < this.mid && this.left && (n = this.left.queryInterval(t, i, r))) return n;
    if (i > this.mid && this.right && (n = this.right.queryInterval(t, i, r))) return n;
    return i < this.mid ? u24(this.leftPoints, i, r) : t > this.mid ? l26(this.rightPoints, t, r) : g21(this.leftPoints, r);
};
var p22 = m23.prototype;
p22.insert = function(t) {
    this.root ? this.root.insert(t) : this.root = new n27(t[0], null, null, [
        t
    ], [
        t
    ]);
}, p22.remove = function(t) {
    if (this.root) {
        var i = this.root.remove(t);
        return 2 === i && (this.root = null), 0 !== i;
    }
    return !1;
}, p22.queryPoint = function(t, i) {
    if (this.root) return this.root.queryPoint(t, i);
}, p22.queryInterval = function(t, i, r) {
    if (t <= i && this.root) return this.root.queryInterval(t, i, r);
}, Object.defineProperty(p22, "count", {
    get: function() {
        return this.root ? this.root.count : 0;
    }
}), Object.defineProperty(p22, "intervals", {
    get: function() {
        return this.root ? this.root.intervals([]) : [];
    }
});
function Tr2(t) {
    return null != t && !Number.isNaN(t);
}
function Rr1(n, e) {
    return +Tr2(e) - +Tr2(n) || r2(n, e);
}
function Ir2(t, e) {
    return +Tr2(e) - +Tr2(t) || o2(t, e);
}
function Wr2(t) {
    return null != t && "" != `${t}`;
}
function jr2(t) {
    return isFinite(t) ? t : NaN;
}
function Br2(t) {
    return t > 0 && isFinite(t) ? t : NaN;
}
function Fr2(t) {
    return t < 0 && isFinite(t) ? t : NaN;
}
function Dr1(t) {
    if (null == t) return;
    const e = t[0], r = t[t.length - 1];
    return o2(e, r);
}
const qr2 = 1e3, _r1 = 6e4, Pr2 = 36e5, Vr2 = 864e5, Hr1 = 6048e5, Ur1 = 2592e6, Yr1 = 31536e6, Xr1 = [
    [
        "millisecond",
        1
    ],
    [
        "2 milliseconds",
        2
    ],
    [
        "5 milliseconds",
        5
    ],
    [
        "10 milliseconds",
        10
    ],
    [
        "20 milliseconds",
        20
    ],
    [
        "50 milliseconds",
        50
    ],
    [
        "100 milliseconds",
        100
    ],
    [
        "200 milliseconds",
        200
    ],
    [
        "500 milliseconds",
        500
    ],
    [
        "second",
        qr2
    ],
    [
        "5 seconds",
        5e3
    ],
    [
        "15 seconds",
        15e3
    ],
    [
        "30 seconds",
        3e4
    ],
    [
        "minute",
        _r1
    ],
    [
        "5 minutes",
        3e5
    ],
    [
        "15 minutes",
        9e5
    ],
    [
        "30 minutes",
        18e5
    ],
    [
        "hour",
        Pr2
    ],
    [
        "3 hours",
        108e5
    ],
    [
        "6 hours",
        216e5
    ],
    [
        "12 hours",
        432e5
    ],
    [
        "day",
        Vr2
    ],
    [
        "2 days",
        1728e5
    ],
    [
        "week",
        Hr1
    ],
    [
        "2 weeks",
        12096e5
    ],
    [
        "month",
        Ur1
    ],
    [
        "3 months",
        7776e6
    ],
    [
        "6 months",
        15552e6
    ],
    [
        "year",
        Yr1
    ],
    [
        "2 years",
        63072e6
    ],
    [
        "5 years",
        15768e7
    ],
    [
        "10 years",
        31536e7
    ],
    [
        "20 years",
        63072e7
    ],
    [
        "50 years",
        15768e8
    ],
    [
        "100 years",
        31536e8
    ]
], Gr1 = new Map([
    [
        "second",
        qr2
    ],
    [
        "minute",
        _r1
    ],
    [
        "hour",
        Pr2
    ],
    [
        "day",
        Vr2
    ],
    [
        "monday",
        Hr1
    ],
    [
        "tuesday",
        Hr1
    ],
    [
        "wednesday",
        Hr1
    ],
    [
        "thursday",
        Hr1
    ],
    [
        "friday",
        Hr1
    ],
    [
        "saturday",
        Hr1
    ],
    [
        "sunday",
        Hr1
    ],
    [
        "week",
        Hr1
    ],
    [
        "month",
        Ur1
    ],
    [
        "year",
        Yr1
    ]
]), Zr1 = new Map([
    [
        "second",
        C16
    ],
    [
        "minute",
        M21
    ],
    [
        "hour",
        F17
    ],
    [
        "day",
        y20
    ],
    [
        "monday",
        W16
    ],
    [
        "tuesday",
        x16
    ],
    [
        "wednesday",
        b18
    ],
    [
        "thursday",
        j16
    ],
    [
        "friday",
        q17
    ],
    [
        "saturday",
        A18
    ],
    [
        "sunday",
        O14
    ],
    [
        "week",
        O14
    ],
    [
        "month",
        oe6
    ],
    [
        "year",
        ie5
    ]
]), Jr1 = new Map([
    [
        "second",
        C16
    ],
    [
        "minute",
        m21
    ],
    [
        "hour",
        d19
    ],
    [
        "day",
        p20
    ],
    [
        "monday",
        Q16
    ],
    [
        "tuesday",
        R15
    ],
    [
        "wednesday",
        V16
    ],
    [
        "thursday",
        X19
    ],
    [
        "friday",
        Z19
    ],
    [
        "saturday",
        $21
    ],
    [
        "sunday",
        P17
    ],
    [
        "week",
        P17
    ],
    [
        "month",
        ge5
    ],
    [
        "year",
        ce5
    ]
]), Kr1 = Symbol("intervalDuration"), Qr1 = Symbol("intervalType");
for (const [t, n] of Zr1)n[Kr1] = Gr1.get(t), n[Qr1] = "time";
for (const [t, n] of Jr1)n[Kr1] = Gr1.get(t), n[Qr1] = "utc";
const to = [
    [
        "year",
        ce5,
        "utc"
    ],
    [
        "month",
        ge5,
        "utc"
    ],
    [
        "day",
        p20,
        "utc",
        15552e6
    ],
    [
        "hour",
        d19,
        "utc",
        2592e5
    ],
    [
        "minute",
        m21,
        "utc",
        216e5
    ],
    [
        "second",
        C16,
        "utc",
        18e5
    ]
], no = [
    [
        "year",
        ie5,
        "time"
    ],
    [
        "month",
        oe6,
        "time"
    ],
    [
        "day",
        y20,
        "time",
        15552e6
    ],
    [
        "hour",
        F17,
        "time",
        2592e5
    ],
    [
        "minute",
        M21,
        "time",
        216e5
    ],
    [
        "second",
        C16,
        "time",
        18e5
    ]
], eo = [
    to[0],
    no[0],
    to[1],
    no[1],
    to[2],
    no[2],
    ...to.slice(3)
];
function ro(t) {
    let n = `${t}`.toLowerCase();
    n.endsWith("s") && (n = n.slice(0, -1));
    let e = 1;
    const r = /^(?:(\d+)\s+)/.exec(n);
    switch(r && (n = n.slice(r[0].length), e = +r[1]), n){
        case "quarter":
            n = "month", e *= 3;
            break;
        case "half":
            n = "month", e *= 6;
    }
    let o = Jr1.get(n);
    if (!o) throw new Error(`unknown interval: ${t}`);
    if (e > 1 && !o.every) throw new Error(`non-periodic interval: ${n}`);
    return [
        n,
        e
    ];
}
function oo(t) {
    return ao(ro(t), "time");
}
function io(t) {
    return ao(ro(t), "utc");
}
function ao([t, n], e) {
    let r = ("time" === e ? Zr1 : Jr1).get(t);
    return n > 1 && (r = r.every(n), r[Kr1] = Gr1.get(t) * n, r[Qr1] = e), r;
}
function lo(t, n) {
    if (!(n > 1)) return;
    const e = t[Kr1];
    if (!Xr1.some(([, t])=>t === e)) return;
    if (e % 864e5 == 0 && 864e5 < e && e < 2592e6) return;
    const [r] = Xr1[e2(([, t])=>Math.log(t)).center(Xr1, Math.log(e * n))];
    return ("time" === t[Qr1] ? oo : io)(r);
}
function so(t, n, e) {
    const r = "time" === n ? v23 : m22;
    if (null == e) return r("year" === t ? "%Y" : "month" === t ? "%Y-%m" : "day" === t ? "%Y-%m-%d" : "hour" === t || "minute" === t ? "%Y-%m-%dT%H:%M" : "second" === t ? "%Y-%m-%dT%H:%M:%S" : "%Y-%m-%dT%H:%M:%S.%L");
    const o = function(t) {
        return "left" === t || "right" === t ? (t, n)=>`\n${t}\n${n}` : "top" === t ? (t, n)=>`${n}\n${t}` : (t, n)=>`${t}\n${n}`;
    }(e);
    switch(t){
        case "millisecond":
            return uo(r(".%L"), r(":%M:%S"), o);
        case "second":
            return uo(r(":%S"), r("%-I:%M"), o);
        case "minute":
            return uo(r("%-I:%M"), r("%p"), o);
        case "hour":
            return uo(r("%-I %p"), r("%b %-d"), o);
        case "day":
            return uo(r("%-d"), r("%b"), o);
        case "month":
            return uo(r("%b"), r("%Y"), o);
        case "year":
            return r("%Y");
    }
    throw new Error("unable to format time ticks");
}
function co(t, n, e) {
    const r = ft1(bt1(n, (t, n)=>Math.abs(n - t)));
    if (r < 1e3) return so("millisecond", "utc", e);
    for (const [o, i, a, l] of function(t) {
        return "time" === t ? no : "utc" === t ? to : eo;
    }(t)){
        if (r > l) break;
        if ("hour" === o && !r) break;
        if (n.every((t)=>i.floor(t) >= t)) return so(o, a, e);
    }
}
function uo(t, n, e) {
    return (r, o, i)=>{
        const a = t(r, o), l = n(r, o), s = o - Dr1(i);
        return o !== s && void 0 !== i[s] && l === n(i[s], s) ? a : e(a, l);
    };
}
const fo = Object.getPrototypeOf(Uint8Array), ho = Object.prototype.toString;
function po(t) {
    return t instanceof Array || t instanceof fo;
}
function yo(t) {
    return t instanceof fo && !function(t) {
        return t instanceof BigInt64Array || t instanceof BigUint64Array;
    }(t);
}
function mo(t) {
    return t?.prototype instanceof fo && !function(t) {
        return t === BigInt64Array || t === BigUint64Array;
    }(t);
}
const go = Symbol("reindex");
function vo(t, n, e) {
    const r = typeof n;
    return "string" === r ? Bi(t) ? bo(t.getChild(n), e) : xo(t, $o(n), e) : "function" === r ? xo(t, n, e) : "number" === r || n instanceof Date || "boolean" === r ? Ho(t, To(n), e) : "function" == typeof n?.transform ? wo(n.transform(t), e) : function(t, n) {
        return null != t && n ? ii1(t, n) : t;
    }(wo(n, e), t?.[go]);
}
function xo(t, n, e) {
    return Ho(t, mo(e) ? (t, e)=>Wo(n(t, e)) : n, e);
}
function wo(t, n) {
    return void 0 === n ? Vo(t) : Fi1(t) ? bo(t, n) : t instanceof n ? t : n.from(t, mo(n) && !yo(t) ? Wo : void 0);
}
function bo(t, n) {
    return null == t ? t : void 0 !== n && n !== Array || !function(t) {
        return t && (8 === t.typeId || 10 === t.typeId) && 1 === t.unit;
    }(t.type) ? wo(t.toArray(), n) : jo(t.toArray());
}
const ko = [
    null
], $o = (t)=>(n)=>{
        const e = n[t];
        return void 0 === e && "Feature" === n.type ? n.properties?.[t] : e;
    }, Mo = {
    transform: oi1
}, Ao = {
    transform: (t)=>t
}, Lo = ()=>1, Eo = ()=>!0, zo = (t)=>null == t ? t : `${t}`, Oo = (t)=>null == t ? t : +t, So = (t)=>t ? t[0] : void 0, No = (t)=>t ? t[1] : void 0, Co = (t)=>t ? t[2] : void 0, To = (t)=>()=>t;
function Ro(t) {
    const n = +`${t}`.slice(1) / 100;
    return (t, e)=>ht1(t, n, e);
}
function Io(t) {
    return yo(t) ? t : Ho(t, Wo, Float64Array);
}
function Wo(t) {
    return null == t ? NaN : Number(t);
}
function jo(t) {
    return Ho(t, Bo);
}
function Bo(t) {
    return t instanceof Date && !isNaN(t) ? t : "string" == typeof t ? o24(t) : null == t || isNaN(t = Number(t)) ? void 0 : new Date(t);
}
function Fo(t, n) {
    return void 0 === t && (t = n), null === t ? [
        void 0,
        "none"
    ] : Si1(t) ? [
        void 0,
        t
    ] : [
        t,
        void 0
    ];
}
function Do(t, n) {
    return void 0 === t && (t = n), null === t || "number" == typeof t ? [
        void 0,
        t
    ] : [
        t,
        void 0
    ];
}
function qo(t, n, e) {
    if (null != t) return _o(t, n, e);
}
function _o(t, n, e) {
    const r = `${t}`.toLowerCase();
    if (!e.includes(r)) throw new Error(`invalid ${n}: ${t}`);
    return r;
}
function Po(t) {
    return Bi(t) ? t : Vo(t);
}
function Vo(t) {
    if (null == t || po(t)) return t;
    if (Fi1(t)) return bo(t);
    switch(t.type){
        case "FeatureCollection":
            return t.features;
        case "GeometryCollection":
            return t.geometries;
        case "Feature":
        case "LineString":
        case "MultiLineString":
        case "MultiPoint":
        case "MultiPolygon":
        case "Point":
        case "Polygon":
        case "Sphere":
            return [
                t
            ];
    }
    return Array.from(t);
}
function Ho(t, n, e = Array) {
    return null == t ? t : t instanceof e ? t.map(n) : e.from(t, n);
}
function Uo(t, n = Array) {
    return t instanceof n ? t.slice() : n.from(t);
}
function Yo({ x: t, x1: n, x2: e }) {
    return void 0 !== t || void 0 !== n || void 0 !== e;
}
function Xo({ y: t, y1: n, y2: e }) {
    return void 0 !== t || void 0 !== n || void 0 !== e;
}
function Go(t) {
    return Yo(t) || Xo(t) || void 0 !== t.interval;
}
function Zo(t) {
    return t?.toString === ho;
}
function Jo(t) {
    return Zo(t) && (void 0 !== t.type || void 0 !== t.domain);
}
function Ko(t) {
    return Zo(t) && "function" != typeof t.transform;
}
function Qo(t) {
    return Ko(t) && void 0 === t.value && void 0 === t.channel;
}
function ti1(t, n, e, r = Ao) {
    return void 0 === n && void 0 === e ? (n = 0, e = void 0 === t ? r : t) : void 0 === n ? n = void 0 === t ? 0 : t : void 0 === e && (e = void 0 === t ? 0 : t), [
        n,
        e
    ];
}
function ni1(t, n) {
    return void 0 === t && void 0 === n ? [
        So,
        No
    ] : [
        t,
        n
    ];
}
function ei1({ z: t, fill: n, stroke: e } = {}) {
    return void 0 === t && ([t] = Fo(n)), void 0 === t && ([t] = Fo(e)), t;
}
function ri1(t) {
    return po(t) ? t.length : t?.numRows;
}
function oi1(t) {
    const n = ri1(t), e = new Uint32Array(n);
    for(let t = 0; t < n; ++t)e[t] = t;
    return e;
}
function ii1(t, n) {
    return po(t) ? Ho(n, (n)=>t[n], t.constructor) : Ho(n, (n)=>t.at(n));
}
function ai1(t) {
    return 1 === t.length ? (n, e)=>t(ii1(e, n)) : t;
}
function li1(t, n, e) {
    return t.subarray ? t.subarray(n, e) : t.slice(n, e);
}
function si1(t) {
    return null !== t && "object" == typeof t ? t.valueOf() : t;
}
function ci1(t, n) {
    if (void 0 !== n[t]) return n[t];
    switch(t){
        case "x1":
        case "x2":
            t = "x";
            break;
        case "y1":
        case "y2":
            t = "y";
    }
    return n[t];
}
function ui1(t) {
    let n;
    return [
        {
            transform: ()=>n,
            label: hi1(t)
        },
        (t)=>n = t
    ];
}
function fi1(t) {
    return null == t ? [
        t
    ] : ui1(t);
}
function hi1(t, n) {
    return "string" == typeof t ? t : t && void 0 !== t.label ? t.label : n;
}
function di1(t, n) {
    return {
        transform (e) {
            const r = t.transform(e), o = n.transform(e);
            return Mi1(r) || Mi1(o) ? Ho(r, (t, n)=>new Date((+r[n] + +o[n]) / 2)) : Ho(r, (t, n)=>(+r[n] + +o[n]) / 2, Float64Array);
        },
        label: t.label
    };
}
function pi1(t, n) {
    const e = yi1(n?.interval, n?.type);
    return e ? Ho(t, e) : t;
}
function yi1(t, n) {
    const e = mi1(t, n);
    return e && ((t)=>Tr2(t) ? e.floor(t) : t);
}
function mi1(t, n) {
    if (null != t) {
        if ("number" == typeof t) return gi1(t);
        if ("string" == typeof t) return ("time" === n ? oo : io)(t);
        if ("function" != typeof t.floor) throw new Error("invalid interval; missing floor method");
        if ("function" != typeof t.offset) throw new Error("invalid interval; missing offset method");
        return t;
    }
}
function gi1(t) {
    0 < (t = +t) && t < 1 && Number.isInteger(1 / t) && (t = -1 / t);
    const n = Math.abs(t);
    return t < 0 ? {
        floor: (t)=>Math.floor(t * n) / n,
        offset: (t, e = 1)=>(t * n + Math.floor(e)) / n,
        range: (t, e)=>Nt1(Math.ceil(t * n), e * n).map((t)=>t / n)
    } : {
        floor: (t)=>Math.floor(t / n) * n,
        offset: (t, e = 1)=>t + n * Math.floor(e),
        range: (t, e)=>Nt1(Math.ceil(t / n), e / n).map((t)=>t * n)
    };
}
function vi1(t, n) {
    if ((t = mi1(t, n)) && "function" != typeof t.range) throw new Error("invalid interval: missing range method");
    return t;
}
function xi1(t) {
    return "function" == typeof t?.range;
}
function wi1(t) {
    return void 0 === t || Ko(t) ? t : {
        value: t
    };
}
function bi1(t) {
    return t && "function" == typeof t[Symbol.iterator];
}
function ki1(t) {
    for (const n of t)if (null != n) return "object" != typeof n || n instanceof Date;
}
function $i1(t) {
    for (const n of t){
        if (null == n) continue;
        const t = typeof n;
        return "string" === t || "boolean" === t;
    }
}
function Mi1(t) {
    for (const n of t)if (null != n) return n instanceof Date;
}
function Ai1(t) {
    for (const n of t)if (null != n) return "string" == typeof n && isNaN(n) && o24(n);
}
function Li1(t) {
    for (const n of t)if (null != n) {
        if ("string" != typeof n) return !1;
        if (n.trim()) return !isNaN(n);
    }
}
function Ei1(t) {
    for (const n of t)if (null != n) return "number" == typeof n;
}
function zi1(t, n) {
    let e;
    for (const r of t)if (null != r) {
        if (!n(r)) return !1;
        e = !0;
    }
    return e;
}
const Oi1 = new Set("none,currentcolor,transparent,aliceblue,antiquewhite,aqua,aquamarine,azure,beige,bisque,black,blanchedalmond,blue,blueviolet,brown,burlywood,cadetblue,chartreuse,chocolate,coral,cornflowerblue,cornsilk,crimson,cyan,darkblue,darkcyan,darkgoldenrod,darkgray,darkgreen,darkgrey,darkkhaki,darkmagenta,darkolivegreen,darkorange,darkorchid,darkred,darksalmon,darkseagreen,darkslateblue,darkslategray,darkslategrey,darkturquoise,darkviolet,deeppink,deepskyblue,dimgray,dimgrey,dodgerblue,firebrick,floralwhite,forestgreen,fuchsia,gainsboro,ghostwhite,gold,goldenrod,gray,green,greenyellow,grey,honeydew,hotpink,indianred,indigo,ivory,khaki,lavender,lavenderblush,lawngreen,lemonchiffon,lightblue,lightcoral,lightcyan,lightgoldenrodyellow,lightgray,lightgreen,lightgrey,lightpink,lightsalmon,lightseagreen,lightskyblue,lightslategray,lightslategrey,lightsteelblue,lightyellow,lime,limegreen,linen,magenta,maroon,mediumaquamarine,mediumblue,mediumorchid,mediumpurple,mediumseagreen,mediumslateblue,mediumspringgreen,mediumturquoise,mediumvioletred,midnightblue,mintcream,mistyrose,moccasin,navajowhite,navy,oldlace,olive,olivedrab,orange,orangered,orchid,palegoldenrod,palegreen,paleturquoise,palevioletred,papayawhip,peachpuff,peru,pink,plum,powderblue,purple,rebeccapurple,red,rosybrown,royalblue,saddlebrown,salmon,sandybrown,seagreen,seashell,sienna,silver,skyblue,slateblue,slategray,slategrey,snow,springgreen,steelblue,tan,teal,thistle,tomato,turquoise,violet,wheat,white,whitesmoke,yellow".split(","));
function Si1(t) {
    return "string" == typeof t && (t = t.toLowerCase().trim(), /^#[0-9a-f]{3,8}$/.test(t) || /^(?:url|var|rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix)\(.*\)$/.test(t) || Oi1.has(t));
}
function Ni1(t) {
    return "number" == typeof t && (0 <= t && t <= 1 || isNaN(t));
}
function Ci1(t) {
    return null == t || Ti1(t);
}
function Ti1(t) {
    return /^\s*none\s*$/i.test(t);
}
function Ri1(t, n) {
    return qo(t, n, [
        "middle",
        "top-left",
        "top",
        "top-right",
        "right",
        "bottom-right",
        "bottom",
        "bottom-left",
        "left"
    ]);
}
function Ii1(t = "middle") {
    return Ri1(t, "frameAnchor");
}
function Wi1(t) {
    return bi1(t) ? function(t) {
        console.warn("named iterables are deprecated; please use an object instead");
        const n = new Set;
        return Object.fromEntries(Array.from(t, (t)=>{
            const { name: e } = t;
            if (null == e) throw new Error("missing name");
            const r = `${e}`;
            if ("__proto__" === r) throw new Error(`illegal name: ${r}`);
            if (n.has(r)) throw new Error(`duplicate name: ${r}`);
            return n.add(r), [
                e,
                t
            ];
        }));
    }(t) : t;
}
function ji1(t) {
    return !0 === t ? t = "frame" : !1 === t ? t = null : null != t && (t = _o(t, "clip", [
        "frame",
        "sphere"
    ])), t;
}
function Bi(t) {
    return t && "function" == typeof t.getChild && "function" == typeof t.toArray && t.schema && Array.isArray(t.schema.fields);
}
function Fi1(t) {
    return t && "function" == typeof t.toArray && t.type;
}
const Di1 = Symbol("position"), qi1 = Symbol("color"), _i1 = Symbol("radius"), Pi1 = Symbol("length"), Vi = Symbol("opacity"), Hi1 = Symbol("symbol"), Ui1 = Symbol("projection"), Yi1 = new Map([
    [
        "x",
        Di1
    ],
    [
        "y",
        Di1
    ],
    [
        "fx",
        Di1
    ],
    [
        "fy",
        Di1
    ],
    [
        "r",
        _i1
    ],
    [
        "color",
        qi1
    ],
    [
        "opacity",
        Vi
    ],
    [
        "symbol",
        Hi1
    ],
    [
        "length",
        Pi1
    ],
    [
        "projection",
        Ui1
    ]
]);
const Xi = Math.sqrt(3), Gi1 = 2 / Xi, Zi1 = new Map([
    [
        "asterisk",
        U13
    ],
    [
        "circle",
        Z17
    ],
    [
        "cross",
        tt8
    ],
    [
        "diamond",
        et5
    ],
    [
        "diamond2",
        st6
    ],
    [
        "hexagon",
        {
            draw (t, n) {
                const e = Math.sqrt(n / Math.PI), r = e * Gi1, o = r / 2;
                t.moveTo(0, r), t.lineTo(e, o), t.lineTo(e, -o), t.lineTo(0, -r), t.lineTo(-e, -o), t.lineTo(-e, o), t.closePath();
            }
        }
    ],
    [
        "plus",
        ot7
    ],
    [
        "square",
        ht7
    ],
    [
        "square2",
        _t3
    ],
    [
        "star",
        ct4
    ],
    [
        "times",
        mt4
    ],
    [
        "triangle",
        ft5
    ],
    [
        "triangle2",
        xt3
    ],
    [
        "wye",
        gt4
    ]
]);
function Ji1(t) {
    return t && "function" == typeof t.draw;
}
function Ki1(t) {
    return !!Ji1(t) || "string" == typeof t && Zi1.has(t.toLowerCase());
}
function Qi1(t) {
    if (null == t || Ji1(t)) return t;
    const n = Zi1.get(`${t}`.toLowerCase());
    if (n) return n;
    throw new Error(`invalid symbol: ${t}`);
}
function ta({ filter: t, sort: n, reverse: e, transform: r, initializer: o, ...i } = {}, a) {
    if (void 0 === r && (null != t && (r = aa(t)), null == n || Qo(n) || (r = ea(r, fa(n))), e && (r = ea(r, sa))), null != a && null != o) throw new Error("transforms cannot be applied after initializers");
    return {
        ...i,
        ...(null === n || Qo(n)) && {
            sort: n
        },
        transform: ea(r, a)
    };
}
function na({ filter: t, sort: n, reverse: e, initializer: r, ...o } = {}, i) {
    return void 0 === r && (null != t && (r = aa(t)), null == n || Qo(n) || (r = ra(r, fa(n))), e && (r = ra(r, sa))), {
        ...o,
        ...(null === n || Qo(n)) && {
            sort: n
        },
        initializer: ra(r, i)
    };
}
function ea(t, n) {
    return null == t ? null === n ? void 0 : n : null == n ? null === t ? void 0 : t : function(e, r, o) {
        return { data: e, facets: r } = t.call(this, e, r, o), n.call(this, Po(e), r, o);
    };
}
function ra(t, n) {
    return null == t ? null === n ? void 0 : n : null == n ? null === t ? void 0 : t : function(e, r, o, ...i) {
        let a, l, s, c, u, f;
        return { data: l = e, facets: s = r, channels: a } = t.call(this, e, r, o, ...i), { data: u = l, facets: f = s, channels: c } = n.call(this, l, s, {
            ...o,
            ...a
        }, ...i), {
            data: u,
            facets: f,
            channels: {
                ...a,
                ...c
            }
        };
    };
}
function oa(t, n) {
    return (null != t.initializer ? na : ta)(t, n);
}
function ia(t, n) {
    return oa(n, aa(t));
}
function aa(t) {
    return (n, e)=>{
        const r = vo(n, t);
        return {
            data: n,
            facets: e.map((t)=>t.filter((t)=>r[t]))
        };
    };
}
function la({ sort: t, ...n } = {}) {
    return {
        ...oa(n, sa),
        sort: Qo(t) ? t : null
    };
}
function sa(t, n) {
    return {
        data: t,
        facets: n.map((t)=>t.slice().reverse())
    };
}
function ca({ seed: t, sort: n, ...e } = {}) {
    return {
        ...oa(e, da(null == t ? Math.random : w15(t))),
        sort: Qo(n) ? n : null
    };
}
function ua(t, { sort: n, ...e } = {}) {
    return {
        ...(Ko(t) && void 0 !== t.channel ? na : oa)(e, fa(t)),
        sort: Qo(n) ? n : null
    };
}
function fa(t) {
    return ("function" == typeof t && 1 !== t.length ? ha : da)(t);
}
function ha(t) {
    return (n, e)=>{
        const r = po(n) ? (e, r)=>t(n[e], n[r]) : (e, r)=>t(n.get(e), n.get(r));
        return {
            data: n,
            facets: e.map((t)=>t.slice().sort(r))
        };
    };
}
function da(t) {
    let n, e;
    ({ channel: n, value: t, order: e } = {
        ...wi1(t)
    });
    const r = n?.startsWith("-");
    if (r && (n = n.slice(1)), void 0 === e && (e = r ? Ir2 : Rr1), "function" != typeof e) switch(`${e}`.toLowerCase()){
        case "ascending":
            e = Rr1;
            break;
        case "descending":
            e = Ir2;
            break;
        default:
            throw new Error(`invalid order: ${e}`);
    }
    return (r, o, i)=>{
        let a;
        if (void 0 === n) a = vo(r, t);
        else {
            if (void 0 === i) throw new Error("channel sort requires an initializer");
            if (a = i[n], !a) return {};
            a = a.value;
        }
        const l = (t, n)=>e(a[t], a[n]);
        return {
            data: r,
            facets: o.map((t)=>t.slice().sort(l))
        };
    };
}
function pa(t, n) {
    return va(null, null, t, n);
}
function ya(t = {
    y: "count"
}, n = {}) {
    const { x: e = Ao } = n;
    if (null == e) throw new Error("missing channel: x");
    return va(e, null, t, n);
}
function ma(t = {
    x: "count"
}, n = {}) {
    const { y: e = Ao } = n;
    if (null == e) throw new Error("missing channel: y");
    return va(null, e, t, n);
}
function ga(t = {
    fill: "count"
}, n = {}) {
    let { x: e, y: r } = n;
    if ([e, r] = ni1(e, r), null == e) throw new Error("missing channel: x");
    if (null == r) throw new Error("missing channel: y");
    return va(e, r, t, n);
}
function va(t, n, { data: e = Ia, filter: r, sort: o, reverse: i, ...a } = {}, l = {}) {
    a = La(a, l), e = Oa(e, Ao), o = null == o ? void 0 : Ea("sort", o, l), r = null == r ? void 0 : za("filter", r, l);
    const [s, c] = fi1(t), [u, f] = fi1(n), { z: h, fill: d, stroke: p, x1: y, x2: m, y1: g, y2: v, ...x } = l, [w, b] = fi1(h), [k] = Fo(d), [$] = Fo(p), [M, A] = fi1(k), [L, E] = fi1($);
    return {
        ..."z" in l && {
            z: w || h
        },
        ..."fill" in l && {
            fill: M || d
        },
        ..."stroke" in l && {
            stroke: L || p
        },
        ...ta(x, (l, s, u)=>{
            const d = pi1(vo(l, t), u?.x), p = pi1(vo(l, n), u?.y), y = vo(l, h), m = vo(l, k), g = vo(l, $), v = Na(a, {
                z: y,
                fill: m,
                stroke: g
            }), x = [], w = [], M = d && c([]), L = p && f([]), z = y && b([]), O = m && A([]), S = g && E([]);
            let N = 0;
            for (const t of a)t.initialize(l);
            o && o.initialize(l), r && r.initialize(l);
            for (const t of s){
                const n = [];
                for (const n of a)n.scope("facet", t);
                o && o.scope("facet", t), r && r.scope("facet", t);
                for (const [i, s] of $a(t, v))for (const [t, c] of $a(s, p))for (const [s, u] of $a(c, d)){
                    const c = {
                        data: l
                    };
                    if (d && (c.x = s), p && (c.y = t), v && (c.z = i), !r || r.reduce(u, c)) {
                        n.push(N++), w.push(e.reduceIndex(u, l, c)), d && M.push(s), p && L.push(t), y && z.push(v === y ? i : y[u[0]]), m && O.push(v === m ? i : m[u[0]]), g && S.push(v === g ? i : g[u[0]]);
                        for (const t of a)t.reduce(u, c);
                        o && o.reduce(u, c);
                    }
                }
                x.push(n);
            }
            return Ca(x, o, i), {
                data: w,
                facets: x
            };
        }),
        ...!xa(a, "x") && (s ? {
            x: s
        } : {
            x1: y,
            x2: m
        }),
        ...!xa(a, "y") && (u ? {
            y: u
        } : {
            y1: g,
            y2: v
        }),
        ...Object.fromEntries(a.map(({ name: t, output: n })=>[
                t,
                n
            ]))
    };
}
function xa(t, ...n) {
    for (const { name: e } of t)if (n.includes(e)) return !0;
    return !1;
}
function wa(t, n, e = ba) {
    const r = Object.entries(t);
    return null != n.title && void 0 === t.title && r.push([
        "title",
        ja
    ]), null != n.href && void 0 === t.href && r.push([
        "href",
        Wa
    ]), r.filter(([, t])=>void 0 !== t).map(([t, r])=>null === r ? function(t) {
            return {
                name: t,
                initialize () {},
                scope () {},
                reduce () {}
            };
        }(t) : e(t, r, n));
}
function ba(t, n, e, r = ka) {
    let o;
    Zo(n) && "reduce" in n && (o = n.scale, n = n.reduce);
    const i = r(t, n, e), [a, l] = ui1(i.label);
    let s;
    return {
        name: t,
        output: void 0 === o ? a : {
            value: a,
            scale: o
        },
        initialize (t) {
            i.initialize(t), s = l([]);
        },
        scope (t, n) {
            i.scope(t, n);
        },
        reduce (t, n) {
            s.push(i.reduce(t, n));
        }
    };
}
function ka(t, n, e, r = Ma) {
    const o = ci1(t, e), i = r(n, o);
    let a, l;
    return {
        label: hi1(i === Fa ? null : o, i.label),
        initialize (t) {
            a = void 0 === o ? t : vo(t, o), "data" === i.scope && (l = i.reduceIndex(oi1(t), a));
        },
        scope (t, n) {
            i.scope === t && (l = i.reduceIndex(n, a));
        },
        reduce: (t, n)=>null == i.scope ? i.reduceIndex(t, a, n) : i.reduceIndex(t, a, l, n)
    };
}
function $a(t, n) {
    return n ? q7(t, (t)=>n[t]) : [
        [
            ,
            t
        ]
    ];
}
function Ma(t, n, e = Aa) {
    if (null == t) return e(t);
    if ("function" == typeof t.reduceIndex) return t;
    if ("function" == typeof t.reduce && Zo(t)) return function(t) {
        return console.warn("deprecated reduce interface; implement reduceIndex instead."), {
            ...t,
            reduceIndex: t.reduce.bind(t)
        };
    }(t);
    if ("function" == typeof t) return r = t, {
        reduceIndex: (t, n, e)=>r(ii1(n, t), e)
    };
    var r;
    if (/^p\d{2}$/i.test(t)) return Ta(Ro(t));
    switch(`${t}`.toLowerCase()){
        case "first":
            return Wa;
        case "last":
            return Ba;
        case "identity":
            return Ia;
        case "count":
            return Fa;
        case "distinct":
            return Da;
        case "sum":
            return null == n ? Fa : qa;
        case "proportion":
            return _a(n, "data");
        case "proportion-facet":
            return _a(n, "facet");
        case "deviation":
            return Ta(E3);
        case "min":
            return Ta(ut1);
        case "min-index":
            return Ta(lt1);
        case "max":
            return Ta(ft1);
        case "max-index":
            return Ta(it2);
        case "mean":
            return Ra(Mt);
        case "median":
            return Ra(vt1);
        case "variance":
            return Ta(N4);
        case "mode":
            return Ta(At1);
    }
    return e(t);
}
function Aa(t) {
    throw new Error(`invalid reduce: ${t}`);
}
function La(t, n) {
    return wa(t, n, Ea);
}
function Ea(t, n, e) {
    return ba(t, n, e, za);
}
function za(t, n, e) {
    return ka(t, n, e, Oa);
}
function Oa(t, n) {
    return Ma(t, n, Sa);
}
function Sa(t) {
    switch(`${t}`.toLowerCase()){
        case "x":
            return Pa;
        case "y":
            return Va;
        case "z":
            return Ha;
    }
    throw new Error(`invalid group reduce: ${t}`);
}
function Na(t, n) {
    for(const e in n){
        const r = n[e];
        if (void 0 !== r && !t.some((t)=>t.name === e)) return r;
    }
}
function Ca(t, n, e) {
    if (n) {
        const e = n.output.transform(), r = (t, n)=>Rr1(e[t], e[n]);
        t.forEach((t)=>t.sort(r));
    }
    e && t.forEach((t)=>t.reverse());
}
function Ta(t) {
    return {
        reduceIndex: (n, e)=>t(n, (t)=>e[t])
    };
}
function Ra(t) {
    return {
        reduceIndex (n, e) {
            const r = t(n, (t)=>e[t]);
            return Mi1(e) ? new Date(r) : r;
        }
    };
}
const Ia = {
    reduceIndex: (t, n)=>ii1(n, t)
}, Wa = {
    reduceIndex: (t, n)=>n[t[0]]
}, ja = {
    reduceIndex (t, n) {
        const e = H6(I4(t, (t)=>t.length, (t)=>n[t]), No), r = e.slice(-5).reverse();
        if (r.length < e.length) {
            const t = e.slice(0, -4);
            r[4] = [
                `… ${t.length.toLocaleString("en-US")} more`,
                jt1(t, No)
            ];
        }
        return r.map(([t, n])=>`${t} (${n.toLocaleString("en-US")})`).join("\n");
    }
}, Ba = {
    reduceIndex: (t, n)=>n[t[t.length - 1]]
}, Fa = {
    label: "Frequency",
    reduceIndex: (t)=>t.length
}, Da = {
    label: "Distinct",
    reduceIndex (t, n) {
        const e = new t1;
        for (const r of t)e.add(n[r]);
        return e.size;
    }
}, qa = Ta(jt1);
function _a(t, n) {
    return null == t ? {
        scope: n,
        label: "Frequency",
        reduceIndex: (t, n, e = 1)=>t.length / e
    } : {
        scope: n,
        reduceIndex: (t, n, e = 1)=>jt1(t, (t)=>n[t]) / e
    };
}
const Pa = {
    reduceIndex: (t, n, { x: e })=>e
}, Va = {
    reduceIndex: (t, n, { y: e })=>e
}, Ha = {
    reduceIndex: (t, n, { z: e })=>e
};
function Ua(t) {
    if ("function" != typeof t) throw new Error(`invalid test function: ${t}`);
    return {
        reduceIndex: (n, e, { data: r })=>e[n.find(po(r) ? (n)=>t(r[n], n, r) : (n)=>t(r.get(n), n, r))]
    };
}
function Ya(t, { scale: n, type: e, value: r, filter: o, hint: i, label: a = hi1(r) }, l) {
    return void 0 === i && "function" == typeof r?.transform && (i = r.hint), Za(l, {
        scale: n,
        type: e,
        value: vo(t, r),
        label: a,
        filter: o,
        hint: i
    });
}
function Xa(t, n) {
    return Object.fromEntries(Object.entries(t).map(([t, e])=>[
            t,
            Ya(n, e, t)
        ]));
}
function Ga(t, n) {
    const e = Object.fromEntries(Object.entries(t).map(([t, { scale: e, value: r }])=>{
        const o = null == e ? null : n[e];
        return [
            t,
            null == o ? r : Ho(r, o)
        ];
    }));
    return e.channels = t, e;
}
function Za(t, n) {
    const { scale: e, value: r } = n;
    if (!0 === e || "auto" === e) switch(t){
        case "fill":
        case "stroke":
        case "color":
            n.scale = !0 !== e && zi1(r, Si1) ? null : "color", n.defaultScale = "color";
            break;
        case "fillOpacity":
        case "strokeOpacity":
        case "opacity":
            n.scale = !0 !== e && zi1(r, Ni1) ? null : "opacity", n.defaultScale = "opacity";
            break;
        case "symbol":
            !0 !== e && zi1(r, Ki1) ? (n.scale = null, n.value = Ho(r, Qi1)) : n.scale = "symbol", n.defaultScale = "symbol";
            break;
        default:
            n.scale = Yi1.has(t) ? t : null;
    }
    else if (!1 === e) n.scale = null;
    else if (null != e && !Yi1.has(e)) throw new Error(`unknown scale: ${e}`);
    return n;
}
function Ja(t, n) {
    for(const e in t){
        const r = t[e];
        if (r.scale === n) return r;
    }
}
function Ka(t, n) {
    const e = t.original;
    if (e === t) return n;
    const r = n.value, o = n.value = [];
    for(let n = 0; n < e.length; ++n){
        const i = r[e[n][0]];
        for (const e of t[n])o[e] = i;
    }
    return n;
}
function Qa(t, n, e) {
    const r = tl(t, n);
    return Ho(tl(t, e), (t, n)=>Math.abs(t - r[n]), Float64Array);
}
function tl(t, n, e) {
    let r = t[n];
    if (r || void 0 === e || (r = t[e]), r) return r.value;
    throw new Error(`missing channel: ${n}`);
}
function nl(t) {
    if (null == t || "function" == typeof t) return t;
    switch(`${t}`.toLowerCase()){
        case "ascending":
            return el;
        case "descending":
            return rl;
    }
    throw new Error(`invalid order: ${t}`);
}
function el([t, n], [e, r]) {
    return Rr1(n, r) || Rr1(t, e);
}
function rl([t, n], [e, r]) {
    return Ir2(n, r) || Rr1(t, e);
}
function ol(t, n) {
    let e = t[n];
    if (e) {
        for(; e.source;)e = e.source;
        return null === e.source ? null : e;
    }
}
const il = new Map([
    [
        "accent",
        t17
    ],
    [
        "category10",
        b17
    ],
    [
        "dark2",
        r22
    ],
    [
        "observable10",
        n22
    ],
    [
        "paired",
        s25
    ],
    [
        "pastel1",
        o21
    ],
    [
        "pastel2",
        m19
    ],
    [
        "set1",
        h25
    ],
    [
        "set2",
        l20
    ],
    [
        "set3",
        p19
    ],
    [
        "tableau10",
        i25
    ]
]);
const al = new Map([
    ...il,
    [
        "brbg",
        sl(M18, y18)
    ],
    [
        "prgn",
        sl(w18, A16)
    ],
    [
        "piyg",
        sl(P16, B14)
    ],
    [
        "puor",
        sl(G18, R14)
    ],
    [
        "rdbu",
        sl(Y16, x15)
    ],
    [
        "rdgy",
        sl(O13, g18)
    ],
    [
        "rdylbu",
        sl(v20, S12)
    ],
    [
        "rdylgn",
        sl(C15, I13)
    ],
    [
        "spectral",
        sl(D16, T13)
    ],
    [
        "burd",
        cl(Y16, x15)
    ],
    [
        "buylrd",
        cl(v20, S12)
    ],
    [
        "blues",
        ll(bf, tf)
    ],
    [
        "greens",
        ll(rf, nf)
    ],
    [
        "greys",
        ll(sf, of)
    ],
    [
        "oranges",
        ll(uf, Mf)
    ],
    [
        "purples",
        ll(mf, hf)
    ],
    [
        "reds",
        ll(lf, pf)
    ],
    [
        "turbo",
        ul(gf)
    ],
    [
        "viridis",
        ul(Sf)
    ],
    [
        "magma",
        ul(Cf)
    ],
    [
        "inferno",
        ul(If)
    ],
    [
        "plasma",
        ul(Df)
    ],
    [
        "cividis",
        ul(yf)
    ],
    [
        "cubehelix",
        ul(wf)
    ],
    [
        "warm",
        ul(Af)
    ],
    [
        "cool",
        ul(Pf)
    ],
    [
        "bugn",
        ll(k12, V15)
    ],
    [
        "bupu",
        ll(W14, j15)
    ],
    [
        "gnbu",
        ll(q16, z16)
    ],
    [
        "orrd",
        ll(E13, F16)
    ],
    [
        "pubu",
        ll(K18, L15)
    ],
    [
        "pubugn",
        ll(H18, J18)
    ],
    [
        "purd",
        ll(N14, Q14)
    ],
    [
        "rdpu",
        ll(U12, X16)
    ],
    [
        "ylgn",
        ll(_13, ff)
    ],
    [
        "ylgnbu",
        ll(Z16, $20)
    ],
    [
        "ylorbr",
        ll(ef, af)
    ],
    [
        "ylorrd",
        ll(df, cf)
    ],
    [
        "rainbow",
        fl(Gf)
    ],
    [
        "sinebow",
        fl(Of)
    ]
]);
function ll(t, n) {
    return ({ length: e })=>1 === e ? [
            t[3][1]
        ] : 2 === e ? [
            t[3][1],
            t[3][2]
        ] : (e = Math.max(3, Math.floor(e))) > 9 ? $11(n, e) : t[e];
}
function sl(t, n) {
    return ({ length: e })=>2 === e ? [
            t[3][0],
            t[3][2]
        ] : (e = Math.max(3, Math.floor(e))) > 11 ? $11(n, e) : t[e];
}
function cl(t, n) {
    return ({ length: e })=>2 === e ? [
            t[3][2],
            t[3][0]
        ] : (e = Math.max(3, Math.floor(e))) > 11 ? $11((t)=>n(1 - t), e) : t[e].slice().reverse();
}
function ul(t) {
    return ({ length: n })=>$11(t, Math.max(2, Math.floor(n)));
}
function fl(t) {
    return ({ length: n })=>$11(t, Math.floor(n) + 1).slice(0, -1);
}
function hl(t) {
    const n = `${t}`.toLowerCase();
    if (!al.has(n)) throw new Error(`unknown ordinal scheme: ${n}`);
    return al.get(n);
}
function dl(t, n) {
    const e = hl(t), r = "function" == typeof e ? e({
        length: n
    }) : e;
    return r.length !== n ? r.slice(0, n) : r;
}
const pl = new Map([
    [
        "brbg",
        y18
    ],
    [
        "prgn",
        A16
    ],
    [
        "piyg",
        B14
    ],
    [
        "puor",
        R14
    ],
    [
        "rdbu",
        x15
    ],
    [
        "rdgy",
        g18
    ],
    [
        "rdylbu",
        S12
    ],
    [
        "rdylgn",
        I13
    ],
    [
        "spectral",
        T13
    ],
    [
        "burd",
        (t)=>x15(1 - t)
    ],
    [
        "buylrd",
        (t)=>S12(1 - t)
    ],
    [
        "blues",
        tf
    ],
    [
        "greens",
        nf
    ],
    [
        "greys",
        of
    ],
    [
        "purples",
        hf
    ],
    [
        "reds",
        pf
    ],
    [
        "oranges",
        Mf
    ],
    [
        "turbo",
        gf
    ],
    [
        "viridis",
        Sf
    ],
    [
        "magma",
        Cf
    ],
    [
        "inferno",
        If
    ],
    [
        "plasma",
        Df
    ],
    [
        "cividis",
        yf
    ],
    [
        "cubehelix",
        wf
    ],
    [
        "warm",
        Af
    ],
    [
        "cool",
        Pf
    ],
    [
        "bugn",
        V15
    ],
    [
        "bupu",
        j15
    ],
    [
        "gnbu",
        z16
    ],
    [
        "orrd",
        F16
    ],
    [
        "pubugn",
        J18
    ],
    [
        "pubu",
        L15
    ],
    [
        "purd",
        Q14
    ],
    [
        "rdpu",
        X16
    ],
    [
        "ylgnbu",
        $20
    ],
    [
        "ylgn",
        ff
    ],
    [
        "ylorbr",
        af
    ],
    [
        "ylorrd",
        cf
    ],
    [
        "rainbow",
        Gf
    ],
    [
        "sinebow",
        Of
    ]
]);
function yl(t) {
    const n = `${t}`.toLowerCase();
    if (!pl.has(n)) throw new Error(`unknown quantitative scheme: ${n}`);
    return pl.get(n);
}
const ml = new Set([
    "brbg",
    "prgn",
    "piyg",
    "puor",
    "rdbu",
    "rdgy",
    "rdylbu",
    "rdylgn",
    "spectral",
    "burd",
    "buylrd"
]);
const gl = (t)=>(n)=>t(1 - n), vl = [
    0,
    1
], xl = new Map([
    [
        "number",
        X8
    ],
    [
        "rgb",
        v8
    ],
    [
        "hsl",
        Q7
    ],
    [
        "hcl",
        Z8
    ],
    [
        "lab",
        P8
    ]
]);
function wl(t) {
    const n = `${t}`.toLowerCase();
    if (!xl.has(n)) throw new Error(`unknown interpolator: ${n}`);
    return xl.get(n);
}
function bl(t, n, e, { type: r, nice: o, clamp: i, zero: a, domain: l = Al(t, e), unknown: s, round: c, scheme: u, interval: f, range: h = Yi1.get(t) === _i1 ? El(e, l) : Yi1.get(t) === Pi1 ? zl(e, l) : Yi1.get(t) === Vi ? vl : void 0, interpolate: d = Yi1.get(t) === qi1 ? null == u && void 0 !== h ? v8 : yl(void 0 !== u ? u : "cyclical" === r ? "rainbow" : "turbo") : c ? j7 : X8, reverse: p }) {
    if (f = vi1(f, r), "cyclical" !== r && "sequential" !== r || (r = "linear"), "function" != typeof d && (d = wl(d)), p = !!p, void 0 !== h) {
        if ((l = Vo(l)).length !== (h = Vo(h)).length) {
            if (1 === d.length) throw new Error("invalid piecewise interpolator");
            d = U6(d, h), h = void 0;
        }
    }
    if (1 === d.length ? (p && (d = gl(d), p = !1), void 0 === h && 2 === (h = Float64Array.from(l, (t, n)=>n / (l.length - 1))).length && (h = vl), n.interpolate((h === vl ? To : Nl)(d))) : n.interpolate(d), a) {
        const [t, n] = T4(l);
        if (t > 0 || n < 0) {
            (Dr1(l = Uo(l)) || 1) === Math.sign(t) ? l[0] = 0 : l[l.length - 1] = 0;
        }
    }
    return p && (l = Dt1(l)), n.domain(l).unknown(s), o && (n.nice(function(t, n) {
        return !0 === t ? void 0 : "number" == typeof t ? t : function(t, n) {
            if ((t = vi1(t, n)) && "function" != typeof t.ceil) throw new Error("invalid interval: missing ceil method");
            return t;
        }(t, n);
    }(o, r)), l = n.domain()), void 0 !== h && n.range(h), i && n.clamp(i), {
        type: r,
        domain: l,
        range: h,
        scale: n,
        interpolate: d,
        interval: f
    };
}
function kl(t, n, { exponent: e = 1, ...r }) {
    return bl(t, xn2().exponent(e), n, {
        ...r,
        type: "pow"
    });
}
function $l(t, e, { domain: r = [
    0
], unknown: o, scheme: i = "rdylbu", interpolate: a, range: l = void 0 !== a ? $11(a, r.length + 1) : Yi1.get(t) === qi1 ? dl(i, r.length + 1) : void 0, reverse: s }) {
    const c = Dr1(r = Vo(r));
    if (!isNaN(c) && !function(t, e) {
        for(let r = 1, o = t.length, i = t[0]; r < o; ++r){
            const o = o2(i, i = t[r]);
            if (0 !== o && o !== e) return !1;
        }
        return !0;
    }(r, c)) throw new Error(`the ${t} scale has a non-monotonic domain`);
    return s && (l = Dt1(l)), {
        type: "threshold",
        scale: In2(c < 0 ? Dt1(r) : r, void 0 === l ? [] : l).unknown(o),
        domain: r,
        range: l
    };
}
function Ml(t, n = jr2) {
    return t.length ? [
        ut1(t, ({ value: t })=>void 0 === t ? t : ut1(t, n)),
        ft1(t, ({ value: t })=>void 0 === t ? t : ft1(t, n))
    ] : [
        0,
        1
    ];
}
function Al(t, n) {
    const e = Yi1.get(t);
    return (e === _i1 || e === Vi || e === Pi1 ? Ll : Ml)(n);
}
function Ll(t) {
    return [
        0,
        t.length ? ft1(t, ({ value: t })=>void 0 === t ? t : ft1(t, jr2)) : 1
    ];
}
function El(t, n) {
    const e = t.find(({ radius: t })=>void 0 !== t);
    if (void 0 !== e) return [
        0,
        e.radius
    ];
    const r = ht1(t, .5, ({ value: t })=>void 0 === t ? NaN : ht1(t, .25, Br2)), o = n.map((t)=>3 * Math.sqrt(t / r)), i = 30 / ft1(o);
    return i < 1 ? o.map((t)=>t * i) : o;
}
function zl(t, n) {
    const e = vt1(t, ({ value: t })=>void 0 === t ? NaN : vt1(t, Math.abs)), r = n.map((t)=>12 * t / e), o = 60 / ft1(r);
    return o < 1 ? r.map((t)=>t * o) : r;
}
function Ol(t) {
    for (const { value: n } of t)if (void 0 !== n) for (let e of n){
        if (e > 0) return Ml(t, Br2);
        if (e < 0) return Ml(t, Fr2);
    }
    return [
        1,
        10
    ];
}
function Sl(t) {
    const n = [];
    for (const { value: e } of t)if (void 0 !== e) for (const t of e)n.push(t);
    return n;
}
function Nl(t) {
    return (n, e)=>(r)=>t(n + r * (e - n));
}
let Cl, Tl = 0;
function Rl(t) {
    t !== Cl && (Cl = t, console.warn(t), ++Tl);
}
function Il(t, e, r, o, { type: i, nice: a, clamp: l, domain: s = Ml(o), unknown: c, pivot: u = 0, scheme: f, range: h, symmetric: d = !0, interpolate: p = Yi1.get(t) === qi1 ? null == f && void 0 !== h ? v8 : yl(void 0 !== f ? f : "rdbu") : X8, reverse: y }) {
    u = +u, s = Vo(s);
    let [m, g] = s;
    if (s.length > 2 && Rl(`Warning: the diverging ${t} scale domain contains extra elements.`), o2(m, g) < 0 && ([m, g] = [
        g,
        m
    ], y = !y), m = Math.min(m, u), g = Math.max(g, u), "function" != typeof p && (p = wl(p)), void 0 !== h && (p = 1 === p.length ? Nl(p)(...h) : U6(p, h)), y && (p = gl(p)), d) {
        const t = r.apply(u), n = t - r.apply(m), e = r.apply(g) - t;
        n < e ? m = r.invert(t - e) : n > e && (g = r.invert(t + n));
    }
    return e.domain([
        m,
        u,
        g
    ]).unknown(c).interpolator(p), l && e.clamp(l), a && e.nice(a), {
        type: i,
        domain: [
            m,
            g
        ],
        pivot: u,
        interpolate: p,
        scale: e
    };
}
function Wl(t, n, { exponent: e = 1, ...r }) {
    return Il(t, Kn1().exponent(e = +e), function(t) {
        return .5 === t ? Dl : {
            apply: (n)=>Math.sign(n) * Math.pow(Math.abs(n), t),
            invert: (n)=>Math.sign(n) * Math.pow(Math.abs(n), 1 / t)
        };
    }(e), n, {
        ...r,
        type: "diverging-pow"
    });
}
function jl(t, n, { constant: e = 1, ...r }) {
    return Il(t, Jn1().constant(e = +e), function(t) {
        return {
            apply: (n)=>Math.sign(n) * Math.log1p(Math.abs(n / t)),
            invert: (n)=>Math.sign(n) * Math.expm1(Math.abs(n)) * t
        };
    }(e), n, r);
}
const Bl = {
    apply: (t)=>t,
    invert: (t)=>t
}, Fl = {
    apply: Math.log,
    invert: Math.exp
}, Dl = {
    apply: (t)=>Math.sign(t) * Math.sqrt(Math.abs(t)),
    invert: (t)=>Math.sign(t) * (t * t)
};
function ql(t, n, e, r) {
    return bl(t, n, e, r);
}
const _l = Symbol("ordinal");
function Pl(t, n, e, { type: r, interval: o, domain: i, range: a, reverse: l, hint: s }) {
    return o = vi1(o, r), void 0 === i && (i = Ul(e, o, t)), "categorical" !== r && r !== _l || (r = "ordinal"), l && (i = Dt1(i)), i = n.domain(i).domain(), void 0 !== a && ("function" == typeof a && (a = a(i)), n.range(a)), {
        type: r,
        domain: i,
        range: a,
        scale: n,
        hint: s,
        interval: o
    };
}
function Vl(t, n, { type: e, interval: r, domain: o, range: i, scheme: a, unknown: l, ...s }) {
    let c;
    if (r = vi1(r, e), void 0 === o && (o = Ul(n, r, t)), Yi1.get(t) === Hi1) c = function(t) {
        return {
            fill: Yl(t, "fill"),
            stroke: Yl(t, "stroke")
        };
    }(n), i = void 0 === i ? function(t) {
        return Ci1(t.fill) ? wt3 : bt3;
    }(c) : Ho(i, Qi1);
    else if (Yi1.get(t) === qi1 && (void 0 !== i || "ordinal" !== e && e !== _l || (i = function(t, n = "greys") {
        const e = new Set, [r, o] = dl(n, 2);
        for (const n of t)if (null != n) if (!0 === n) e.add(o);
        else {
            if (!1 !== n) return;
            e.add(r);
        }
        return [
            ...e
        ];
    }(o, a), void 0 !== i && (a = void 0)), void 0 === a && void 0 === i && (a = "ordinal" === e ? "turbo" : "observable10"), void 0 !== a)) if (void 0 !== i) {
        const t = yl(a), n = i[0], e = i[1] - i[0];
        i = ({ length: r })=>$11((r)=>t(n + e * r), r);
    } else i = hl(a);
    if (l === z15) throw new Error(`implicit unknown on ${t} scale is not supported`);
    return Pl(t, Y15().unknown(l), n, {
        ...s,
        type: e,
        domain: o,
        range: i,
        hint: c
    });
}
function Hl(t, n, e, r) {
    let { round: o } = e;
    return void 0 !== o && t.round(o = !!o), (t = Pl(r, t, n, e)).round = o, t;
}
function Ul(t, n, e) {
    const r = new t1;
    for (const { value: n, domain: e } of t){
        if (void 0 !== e) return e();
        if (void 0 !== n) for (const t of n)r.add(t);
    }
    if (void 0 !== n) {
        const [t, e] = T4(r).map(n.floor, n);
        return n.range(t, n.offset(e));
    }
    if (r.size > 1e4 && Yi1.get(e) === Di1) throw new Error(`implicit ordinal domain of ${e} scale has more than 10,000 values`);
    return H6(r, Rr1);
}
function Yl(t, n) {
    let e;
    for (const { hint: r } of t){
        const t = r?.[n];
        if (void 0 !== t) {
            if (void 0 === e) e = t;
            else if (e !== t) return;
        }
    }
    return e;
}
function Xl(t, { label: n, inset: e = 0, insetTop: r = e, insetRight: o = e, insetBottom: i = e, insetLeft: a = e, round: l, nice: s, clamp: c, zero: u, align: f, padding: h, projection: d, facet: { label: p = n } = {}, ...y } = {}) {
    const m = {};
    for (const [e, g] of t){
        const t = y[e], v = is(e, g, {
            round: Yi1.get(e) === Di1 ? l : void 0,
            nice: s,
            clamp: c,
            zero: u,
            align: f,
            padding: h,
            projection: d,
            ...t
        });
        if (v) {
            let { label: l = "fx" === e || "fy" === e ? p : n, percent: s, transform: c, inset: u, insetTop: f = void 0 !== u ? u : "y" === e ? r : 0, insetRight: h = void 0 !== u ? u : "x" === e ? o : 0, insetBottom: d = void 0 !== u ? u : "y" === e ? i : 0, insetLeft: y = void 0 !== u ? u : "x" === e ? a : 0 } = t || {};
            if (null == c) c = void 0;
            else if ("function" != typeof c) throw new Error("invalid scale transform; not a function");
            v.percent = !!s, v.label = void 0 === l ? Zl(g, v) : l, v.transform = c, "x" === e || "fx" === e ? (v.insetLeft = +y, v.insetRight = +h) : "y" !== e && "fy" !== e || (v.insetTop = +f, v.insetBottom = +d), m[e] = v;
        }
    }
    return m;
}
function Gl(t) {
    const n = {}, e = {
        scales: n
    };
    for (const [r, o] of Object.entries(t)){
        const { scale: t, type: i, interval: a, label: l } = o;
        n[r] = ms(o), e[r] = t, t.type = i, null != a && (t.interval = a), null != l && (t.label = l);
    }
    return e;
}
function Zl(t = [], n) {
    let e;
    for (const { label: n } of t)if (void 0 !== n) {
        if (void 0 === e) e = n;
        else if (e !== n) return;
    }
    if (void 0 !== e) return !us(n) && n.percent && (e = `${e} (%)`), {
        inferred: !0,
        toString: ()=>e
    };
}
function Jl(t) {
    return Math.sign(Dr1(t.domain())) * Math.sign(Dr1(t.range()));
}
function Kl(t) {
    const { marginTop: n, marginRight: e, marginBottom: r, marginLeft: o, width: i, height: a, facet: { marginTop: l, marginRight: s, marginBottom: c, marginLeft: u } } = t;
    return {
        marginTop: Math.max(n, l),
        marginRight: Math.max(e, s),
        marginBottom: Math.max(r, c),
        marginLeft: Math.max(o, u),
        width: i,
        height: a
    };
}
function Ql({ fx: t, fy: n }, e) {
    const { marginTop: r, marginRight: o, marginBottom: i, marginLeft: a, width: l, height: s } = Kl(e);
    return {
        marginTop: r,
        marginRight: o,
        marginBottom: i,
        marginLeft: a,
        width: t ? t.scale.bandwidth() + a + o : l,
        height: n ? n.scale.bandwidth() + r + i : s,
        facet: {
            width: l,
            height: s
        }
    };
}
function ts(t, n) {
    if (void 0 === t.range) {
        const { insetLeft: e, insetRight: r } = t, { width: o, marginLeft: i = 0, marginRight: a = 0 } = n, l = i + e, s = o - a - r;
        t.range = [
            l,
            Math.max(l, s)
        ], us(t) || (t.range = rs(t)), t.scale.range(t.range);
    }
    es(t);
}
function ns(t, n) {
    if (void 0 === t.range) {
        const { insetTop: e, insetBottom: r } = t, { height: o, marginTop: i = 0, marginBottom: a = 0 } = n, l = i + e, s = o - a - r;
        t.range = [
            Math.max(l, s),
            l
        ], us(t) ? t.range.reverse() : t.range = rs(t), t.scale.range(t.range);
    }
    es(t);
}
function es(t) {
    void 0 === t.round && function({ type: t }) {
        return "point" === t || "band" === t;
    }(t) && function({ scale: t }) {
        const n = t.domain().length, [e, r] = t.range(), o = t.paddingInner ? t.paddingInner() : 1, i = t.paddingOuter ? t.paddingOuter() : t.padding(), a = n - o, l = Math.abs(r - e) / Math.max(1, a + 2 * i);
        return (l - Math.floor(l)) * a;
    }(t) <= 30 && t.scale.round(!0);
}
function rs(t) {
    const n = t.scale.domain().length + fs(t);
    if (!(n > 2)) return t.range;
    const [e, r] = t.range;
    return Array.from({
        length: n
    }, (t, o)=>e + o / (n - 1) * (r - e));
}
function os(t, n, e) {
    return is(t, void 0 === e ? void 0 : [
        {
            hint: e
        }
    ], {
        ...n
    });
}
function is(t, n = [], e = {}) {
    const r = function(t, n, { type: e, domain: r, range: o, scheme: i, pivot: a, projection: l }) {
        if (e = ls(e), "fx" === t || "fy" === t) return "band";
        "x" !== t && "y" !== t || null == l || (e = ss);
        for (const t of n){
            const n = ls(t.type);
            if (void 0 !== n) {
                if (void 0 === e) e = n;
                else if (e !== n) throw new Error(`scale incompatible with channel: ${e} !== ${n}`);
            }
        }
        if (e === ss) return;
        if (void 0 !== e) return e;
        if (void 0 === r && !n.some(({ value: t })=>void 0 !== t)) return;
        const s = Yi1.get(t);
        if (s === _i1) return "sqrt";
        if (s === Vi || s === Pi1) return "linear";
        if (s === Hi1) return "ordinal";
        if ((r || o || []).length > 2) return cs(s);
        if (void 0 !== r) {
            if ($i1(r)) return cs(s);
            if (Mi1(r)) return "utc";
        } else {
            const t = n.map(({ value: t })=>t).filter((t)=>void 0 !== t);
            if (t.some($i1)) return cs(s);
            if (t.some(Mi1)) return "utc";
        }
        if (s === qi1) {
            if (null != a || function(t) {
                return null != t && ml.has(`${t}`.toLowerCase());
            }(i)) return "diverging";
            if (function(t) {
                return null != t && il.has(`${t}`.toLowerCase());
            }(i)) return "categorical";
        }
        return "linear";
    }(t, n, e);
    if (void 0 === e.type && void 0 === e.domain && void 0 === e.range && null == e.interval && "fx" !== t && "fy" !== t && us({
        type: r
    })) {
        const e = n.map(({ value: t })=>t).filter((t)=>void 0 !== t);
        e.some(Mi1) ? Rl(`Warning: some data associated with the ${t} scale are dates. Dates are typically associated with a "utc" or "time" scale rather than a "${as(r)}" scale. If you are using a bar mark, you probably want a rect mark with the interval option instead; if you are using a group transform, you probably want a bin transform instead. If you want to treat this data as ordinal, you can specify the interval of the ${t} scale (e.g., d3.utcDay), or you can suppress this warning by setting the type of the ${t} scale to "${as(r)}".`) : e.some(Ai1) ? Rl(`Warning: some data associated with the ${t} scale are strings that appear to be dates (e.g., YYYY-MM-DD). If these strings represent dates, you should parse them to Date objects. Dates are typically associated with a "utc" or "time" scale rather than a "${as(r)}" scale. If you are using a bar mark, you probably want a rect mark with the interval option instead; if you are using a group transform, you probably want a bin transform instead. If you want to treat this data as ordinal, you can suppress this warning by setting the type of the ${t} scale to "${as(r)}".`) : e.some(Li1) && Rl(`Warning: some data associated with the ${t} scale are strings that appear to be numbers. If these strings represent numbers, you should parse or coerce them to numbers. Numbers are typically associated with a "linear" scale rather than a "${as(r)}" scale. If you want to treat this data as ordinal, you can specify the interval of the ${t} scale (e.g., 1 for integers), or you can suppress this warning by setting the type of the ${t} scale to "${as(r)}".`);
    }
    switch(e.type = r, r){
        case "diverging":
        case "diverging-sqrt":
        case "diverging-pow":
        case "diverging-log":
        case "diverging-symlog":
        case "cyclical":
        case "sequential":
        case "linear":
        case "sqrt":
        case "threshold":
        case "quantile":
        case "pow":
        case "log":
        case "symlog":
            e = ds(n, e, Io);
            break;
        case "identity":
            switch(Yi1.get(t)){
                case Di1:
                    e = ds(n, e, Io);
                    break;
                case Hi1:
                    e = ds(n, e, ps);
            }
            break;
        case "utc":
        case "time":
            e = ds(n, e, jo);
    }
    switch(r){
        case "diverging":
            return function(t, n, e) {
                return Il(t, Gn1(), Bl, n, e);
            }(t, n, e);
        case "diverging-sqrt":
            return function(t, n, e) {
                return Wl(t, n, {
                    ...e,
                    exponent: .5
                });
            }(t, n, e);
        case "diverging-pow":
            return Wl(t, n, e);
        case "diverging-log":
            return function(t, n, { base: e = 10, pivot: r = 1, domain: o = Ml(n, r < 0 ? Fr2 : Br2), ...i }) {
                return Il(t, Hn2().base(e = +e), Fl, n, {
                    domain: o,
                    pivot: r,
                    ...i
                });
            }(t, n, e);
        case "diverging-symlog":
            return jl(t, n, e);
        case "categorical":
        case "ordinal":
        case _l:
            return Vl(t, n, e);
        case "cyclical":
        case "sequential":
        case "linear":
            return function(t, n, e) {
                return bl(t, en2(), n, e);
            }(t, n, e);
        case "sqrt":
            return function(t, n, e) {
                return kl(t, n, {
                    ...e,
                    exponent: .5
                });
            }(t, n, e);
        case "threshold":
            return $l(t, 0, e);
        case "quantile":
            return function(t, n, { range: e, quantiles: r = void 0 === e ? 5 : (e = [
                ...e
            ]).length, n: o = r, scheme: i = "rdylbu", domain: a = Sl(n), unknown: l, interpolate: s, reverse: c }) {
                return void 0 === e && (e = void 0 !== s ? $11(s, o) : Yi1.get(t) === qi1 ? dl(i, o) : void 0), a.length > 0 && (a = Sn2(a, void 0 === e ? {
                    length: o
                } : e).quantiles()), $l(t, 0, {
                    domain: a,
                    range: e,
                    reverse: c,
                    unknown: l
                });
            }(t, n, e);
        case "quantize":
            return function(t, n, { range: e, n: r = void 0 === e ? 5 : (e = [
                ...e
            ]).length, scheme: o = "rdylbu", domain: i = Al(t, n), unknown: a, interpolate: l, reverse: s }) {
                const [c, u] = T4(i);
                let f;
                return void 0 === e ? (f = $8(c, u, r), f[0] <= c && f.splice(0, 1), f[f.length - 1] >= u && f.pop(), r = f.length + 1, e = void 0 !== l ? $11(l, r) : Yi1.get(t) === qi1 ? dl(o, r) : void 0) : (f = $11(X8(c, u), r + 1).slice(1, -1), c instanceof Date && (f = f.map((t)=>new Date(t)))), Dr1(Vo(i)) < 0 && f.reverse(), $l(t, 0, {
                    domain: f,
                    range: e,
                    reverse: s,
                    unknown: a
                });
            }(t, n, e);
        case "pow":
            return kl(t, n, e);
        case "log":
            return function(t, n, { base: e = 10, domain: r = Ol(n), ...o }) {
                return bl(t, gn2().base(e), n, {
                    ...o,
                    domain: r
                });
            }(t, n, e);
        case "symlog":
            return function(t, n, { constant: e = 1, ...r }) {
                return bl(t, vn2().constant(e), n, r);
            }(t, n, e);
        case "utc":
            return function(t, n, e) {
                return ql(t, Fn2(), n, e);
            }(t, n, e);
        case "time":
            return function(t, n, e) {
                return ql(t, Ln2(), n, e);
            }(t, n, e);
        case "point":
            return function(t, n, { align: e = .5, padding: r = .5, ...o }) {
                return Hl(H17().align(e).padding(r), n, o, t);
            }(t, n, e);
        case "band":
            return function(t, n, { align: e = .5, padding: r = .1, paddingInner: o = r, paddingOuter: i = "fx" === t || "fy" === t ? 0 : r, ...a }) {
                return Hl(j14().align(e).paddingInner(o).paddingOuter(i), n, a, t);
            }(t, n, e);
        case "identity":
            return function(t) {
                return {
                    type: "identity",
                    scale: (n = Yi1.get(t), n === Di1 || n === _i1 || n === Pi1 || n === Vi ? un3() : (t)=>t)
                };
                var n;
            }(t);
        case void 0:
            return;
        default:
            throw new Error(`unknown scale type: ${r}`);
    }
}
function as(t) {
    return "symbol" == typeof t ? t.description : t;
}
function ls(t) {
    return "string" == typeof t ? `${t}`.toLowerCase() : t;
}
const ss = {
    toString: ()=>"projection"
};
function cs(t) {
    switch(t){
        case Di1:
            return "point";
        case qi1:
            return _l;
        default:
            return "ordinal";
    }
}
function us({ type: t }) {
    return "ordinal" === t || "point" === t || "band" === t || t === _l;
}
function fs({ type: t }) {
    return "threshold" === t;
}
function hs(t) {
    if (void 0 === t) return !0;
    const n = t.domain(), e = t(n[0]);
    for(let r = 1, o = n.length; r < o; ++r)if (t(n[r]) - e) return !1;
    return !0;
}
function ds(t, { domain: n, ...e }, r) {
    for (const e of t)void 0 !== e.value && (void 0 === n && (n = e.value?.domain), e.value = r(e.value));
    return {
        domain: void 0 === n ? n : r(n),
        ...e
    };
}
function ps(t) {
    return Ho(t, Qi1);
}
function ys(t = {}) {
    let n;
    for(const e in t)if (Yi1.has(e) && Jo(t[e])) {
        if (void 0 !== n) throw new Error("ambiguous scale definition; multiple scales found");
        n = ms(os(e, t[e]));
    }
    if (void 0 === n) throw new Error("invalid scale definition; no scale found");
    return n;
}
function ms({ scale: t, type: n, domain: e, range: r, interpolate: o, interval: i, transform: a, percent: l, pivot: s }) {
    if ("identity" === n) return {
        type: "identity",
        apply: (t)=>t,
        invert: (t)=>t
    };
    const c = t.unknown ? t.unknown() : void 0;
    return {
        type: n,
        domain: Uo(e),
        ...void 0 !== r && {
            range: Uo(r)
        },
        ...void 0 !== a && {
            transform: a
        },
        ...l && {
            percent: l
        },
        ...void 0 !== c && {
            unknown: c
        },
        ...void 0 !== i && {
            interval: i
        },
        ...void 0 !== o && {
            interpolate: o
        },
        ...t.clamp && {
            clamp: t.clamp()
        },
        ...void 0 !== s && {
            pivot: s,
            symmetric: !1
        },
        ...t.base && {
            base: t.base()
        },
        ...t.exponent && {
            exponent: t.exponent()
        },
        ...t.constant && {
            constant: t.constant()
        },
        ...t.align && {
            align: t.align(),
            round: t.round()
        },
        ...t.padding && (t.paddingInner ? {
            paddingInner: t.paddingInner(),
            paddingOuter: t.paddingOuter()
        } : {
            padding: t.padding()
        }),
        ...t.bandwidth && {
            bandwidth: t.bandwidth(),
            step: t.step()
        },
        apply: (n)=>t(n),
        ...t.invert && {
            invert: (n)=>t.invert(n)
        }
    };
}
function gs(t, { fx: n, fy: e }) {
    const r = oi1(t), o = n?.value, i = e?.value;
    return n && e ? I4(r, (t)=>(t.fx = o[t[0]], t.fy = i[t[0]], t), (t)=>o[t], (t)=>i[t]) : n ? I4(r, (t)=>(t.fx = o[t[0]], t), (t)=>o[t]) : I4(r, (t)=>(t.fy = i[t[0]], t), (t)=>i[t]);
}
function vs(t) {
    const n = [], e = new Uint32Array(jt1(t, (t)=>t.length));
    for (const r of t){
        let o = 0;
        for (const n of t)r !== n && (e.set(n, o), o += n.length);
        n.push(e.slice(0, o));
    }
    return n;
}
const xs = new Map([
    [
        "top",
        Ms
    ],
    [
        "right",
        Es
    ],
    [
        "bottom",
        As
    ],
    [
        "left",
        Ls
    ],
    [
        "top-left",
        zs(Ms, Ls)
    ],
    [
        "top-right",
        zs(Ms, Es)
    ],
    [
        "bottom-left",
        zs(As, Ls)
    ],
    [
        "bottom-right",
        zs(As, Es)
    ],
    [
        "top-empty",
        function(t, { y: n }, { x: e, y: r, empty: o }) {
            if (o) return !1;
            if (!n) return;
            const i = ks(n, r);
            if (i > 0) return $s(t, e, n[i - 1]);
        }
    ],
    [
        "right-empty",
        function(t, { x: n }, { x: e, y: r, empty: o }) {
            if (o) return !1;
            if (!n) return;
            const i = ks(n, e);
            if (i < n.length - 1) return $s(t, n[i + 1], r);
        }
    ],
    [
        "bottom-empty",
        function(t, { y: n }, { x: e, y: r, empty: o }) {
            if (o) return !1;
            if (!n) return;
            const i = ks(n, r);
            if (i < n.length - 1) return $s(t, e, n[i + 1]);
        }
    ],
    [
        "left-empty",
        function(t, { x: n }, { x: e, y: r, empty: o }) {
            if (o) return !1;
            if (!n) return;
            const i = ks(n, e);
            if (i > 0) return $s(t, n[i - 1], r);
        }
    ],
    [
        "empty",
        function(t, n, { empty: e }) {
            return e;
        }
    ]
]);
const ws = new WeakMap;
function bs(t) {
    let n = ws.get(t);
    return n || ws.set(t, n = new e1(Ho(t, (t, n)=>[
            t,
            n
        ]))), n;
}
function ks(t, n) {
    return bs(t).get(n);
}
function $s(t, n, e) {
    return function(t, n, e) {
        return n = si1(n), e = si1(e), t.find((t)=>Object.is(si1(t.x), n) && Object.is(si1(t.y), e));
    }(t, n, e)?.empty;
}
function Ms(t, { y: n }, { y: e }) {
    return !n || 0 === ks(n, e);
}
function As(t, { y: n }, { y: e }) {
    return !n || ks(n, e) === n.length - 1;
}
function Ls(t, { x: n }, { x: e }) {
    return !n || 0 === ks(n, e);
}
function Es(t, { x: n }, { x: e }) {
    return !n || ks(n, e) === n.length - 1;
}
function zs(t, n) {
    return function() {
        return t.apply(null, arguments) && n.apply(null, arguments);
    };
}
function Os(t, { channels: { fx: n, fy: e }, groups: r }) {
    return n && e ? t.map(({ x: t, y: n })=>r.get(t)?.get(n) ?? []) : n ? t.map(({ x: t })=>r.get(t) ?? []) : t.map(({ y: t })=>r.get(t) ?? []);
}
const Ss = Math.PI, Ns = 2 * Ss;
function Ts({ projection: t, inset: n = 0, insetTop: e = n, insetRight: r = n, insetBottom: o = n, insetLeft: i = n } = {}, a) {
    if (null == t) return;
    if ("function" == typeof t.stream) return t;
    let l, s, c = "frame";
    if (Zo(t)) {
        let n;
        if ({ type: t, domain: s, inset: n, insetTop: e = void 0 !== n ? n : e, insetRight: r = void 0 !== n ? n : r, insetBottom: o = void 0 !== n ? n : o, insetLeft: i = void 0 !== n ? n : i, clip: c = c, ...l } = t, null == t) return;
    }
    "function" != typeof t && ({ type: t } = Rs(t));
    const { width: u, height: f, marginLeft: h, marginRight: d, marginTop: p, marginBottom: y } = a, m = u - h - d - i - r, g = f - p - y - e - o;
    if (t = t?.({
        width: m,
        height: g,
        clip: c,
        ...l
    }), null == t) return;
    c = function(t, n, e, r, o) {
        if (!1 === t || null == t || "number" == typeof t) return (t)=>t;
        !0 === t && (t = "frame");
        if ("frame" === `${t}`.toLowerCase()) return Ct1(n, e, r, o);
        throw new Error(`unknown projection clip type: ${t}`);
    }(c, h, p, u - d, f - y);
    let v, x = h + i, w = p + e;
    if (null != s) {
        const [[n, e], [r, o]] = Vr1(t).bounds(s), i = Math.min(m / (r - n), g / (o - e));
        i > 0 ? (x -= (i * (n + r) - m) / 2, w -= (i * (e + o) - g) / 2, v = ni({
            point (t, n) {
                this.stream.point(t * i + x, n * i + w);
            }
        })) : Rl("Warning: the projection could not be fit to the specified domain; using the default scale.");
    }
    return v ??= 0 === x && 0 === w ? js() : ni({
        point (t, n) {
            this.stream.point(t + x, n + w);
        }
    }), {
        stream: (n)=>t.stream(v.stream(c(n)))
    };
}
function Rs(t) {
    switch(`${t}`.toLowerCase()){
        case "albers-usa":
            return Is(yi, .7463, .4673);
        case "albers":
            return Ws(Ei, .7463, .4673);
        case "azimuthal-equal-area":
            return Is(wi, 4, 4);
        case "azimuthal-equidistant":
            return Is(_i, Ns, Ns);
        case "conic-conformal":
            return Ws($i, Ns, Ns);
        case "conic-equal-area":
            return Ws(di, 6.1702, 2.9781);
        case "conic-equidistant":
            return Ws(Li, 7.312, 3.6282);
        case "equal-earth":
            return Is(Hi, 5.4133, 2.6347);
        case "equirectangular":
            return Is(zi, Ns, Ss);
        case "gnomonic":
            return Is(Wi, 3.4641, 3.4641);
        case "identity":
            return {
                type: js
            };
        case "reflect-y":
            return {
                type: Bs
            };
        case "mercator":
            return Is(Ri, Ns, Ns);
        case "orthographic":
            return Is(Ui, 2, 2);
        case "stereographic":
            return Is(Ji, 2, 2);
        case "transverse-mercator":
            return Is(Qi, Ns, Ns);
        default:
            throw new Error(`unknown projection type: ${t}`);
    }
}
function Is(t, n, e) {
    return {
        type: ({ width: r, height: o, rotate: i, precision: a = .15, clip: l })=>{
            const s = t();
            return null != a && s.precision?.(a), null != i && s.rotate?.(i), "number" == typeof l && s.clipAngle?.(l), null != r && (s.scale(Math.min(r / n, o / e)), s.translate([
                r / 2,
                o / 2
            ])), s;
        },
        aspectRatio: e / n
    };
}
function Ws(t, n, e) {
    const { type: r, aspectRatio: o } = Is(t, n, e);
    return {
        type: (t)=>{
            const { parallels: n, domain: e, width: o, height: i } = t, a = r(t);
            return null != n && (a.parallels(n), void 0 === e && null != o && a.fitSize([
                o,
                i
            ], {
                type: "Sphere"
            })), a;
        },
        aspectRatio: o
    };
}
const js = To({
    stream: (t)=>t
}), Bs = To(ni({
    point (t, n) {
        this.stream.point(t, -n);
    }
}));
function Fs(t, n, e, r) {
    const o = e[t], i = e[n], a = o.length, l = e[t] = new Float64Array(a).fill(NaN), s = e[n] = new Float64Array(a).fill(NaN);
    let c;
    const u = r.stream({
        point (t, n) {
            l[c] = t, s[c] = n;
        }
    });
    for(c = 0; c < a; ++c)u.point(o[c], i[c]);
}
function Ds({ projection: t } = {}) {
    return null != t && ("function" == typeof t.stream || (Zo(t) && (t = t.type), null != t));
}
function qs(t, n, { projection: e }) {
    const { x: r, y: o } = t;
    let i = {};
    return r && (i.x = r), o && (i.y = o), i = Ga(i, n), e && "x" === r?.scale && "y" === o?.scale && Fs("x", "y", i, e), r && (i.x = Io(i.x)), o && (i.y = Io(i.y)), i;
}
function _s(t) {
    const n = [], e = [], r = {
        scale: "x",
        value: n
    }, o = {
        scale: "y",
        value: e
    }, i = {
        point (t, r) {
            n.push(t), e.push(r);
        },
        lineStart () {},
        lineEnd () {},
        polygonStart () {},
        polygonEnd () {},
        sphere () {}
    };
    for (const n of t.value)j11(n, i);
    return [
        r,
        o
    ];
}
function Ps(t = {}) {
    const { document: n = "undefined" != typeof window ? window.document : void 0, clip: e } = t;
    return {
        document: n,
        clip: ji1(e)
    };
}
function Vs(t, { document: n }) {
    return ht2(o5(t).call(n.documentElement));
}
const Hs = Symbol("unset");
function Us(t) {
    return (1 === t.length ? Ys : Xs)(t);
}
function Ys(t) {
    let n, e = Hs;
    return (r)=>(Object.is(e, r) || (e = r, n = t(r)), n);
}
function Xs(t) {
    let n, e;
    return (...r)=>((e?.length !== r.length || e.some((t, n)=>!Object.is(t, r[n]))) && (e = r, n = t(...r)), n);
}
const Gs = Us((t)=>new Intl.NumberFormat(t)), Zs = Us((t, n)=>new Intl.DateTimeFormat(t, {
        timeZone: "UTC",
        ...n && {
            month: n
        }
    })), Js = Us((t, n)=>new Intl.DateTimeFormat(t, {
        timeZone: "UTC",
        ...n && {
            weekday: n
        }
    }));
function Ks(t = "en-US") {
    const n = Gs(t);
    return (t)=>null == t || isNaN(t) ? void 0 : n.format(t);
}
function Qs(t = "en-US", n = "short") {
    const e = Zs(t, n);
    return (t)=>null == t || isNaN(t = +new Date(Date.UTC(2e3, +t))) ? void 0 : e.format(t);
}
function tc(t = "en-US", n = "short") {
    const e = Js(t, n);
    return (t)=>null == t || isNaN(t = +new Date(Date.UTC(2001, 0, +t))) ? void 0 : e.format(t);
}
function nc(t) {
    return t18(t, "Invalid Date");
}
const ec = function(t = "en-US") {
    const n = Ks(t);
    return (t)=>(t instanceof Date ? nc : "number" == typeof t ? n : zo)(t);
}(), rc = ("undefined" != typeof window ? window.devicePixelRatio > 1 : "undefined" == typeof it) ? 0 : .5;
let oc = 0, ic = 0;
function ac() {
    return "plot-clip-" + ++oc;
}
function lc(t, { title: n, href: e, ariaLabel: r, ariaDescription: o, ariaHidden: i, target: a, fill: l, fillOpacity: s, stroke: c, strokeWidth: u, strokeOpacity: f, strokeLinejoin: h, strokeLinecap: d, strokeMiterlimit: p, strokeDasharray: y, strokeDashoffset: m, opacity: g, mixBlendMode: v, imageFilter: x, paintOrder: w, pointerEvents: b, shapeRendering: k, channels: $ }, { ariaLabel: M, fill: A = "currentColor", fillOpacity: L, stroke: E = "none", strokeOpacity: z, strokeWidth: O, strokeLinecap: S, strokeLinejoin: N, strokeMiterlimit: C, paintOrder: T }) {
    null === A && (l = null, s = null), null === E && (c = null, f = null), Ci1(A) ? Ci1(E) || Ci1(l) && !$?.fill || (E = "none") : !Ci1(E) || Ci1(c) && !$?.stroke || (A = "none");
    const [R, I] = Fo(l, A), [W, j] = Do(s, L), [B, F] = Fo(c, E), [D, q] = Do(f, z), [_, P] = Do(g);
    Ti1(F) || (void 0 === u && (u = O), void 0 === d && (d = S), void 0 === h && (h = N), void 0 !== p || /^\s*round\s*$/i.test(h) || (p = C), Ti1(I) || void 0 !== w || (w = T));
    const [V, H] = Do(u);
    return null !== A && (t.fill = kc(I, "currentColor"), t.fillOpacity = $c(j, 1)), null !== E && (t.stroke = kc(F, "none"), t.strokeWidth = $c(H, 1), t.strokeOpacity = $c(q, 1), t.strokeLinejoin = kc(h, "miter"), t.strokeLinecap = kc(d, "butt"), t.strokeMiterlimit = $c(p, 4), t.strokeDasharray = kc(y, "none"), t.strokeDashoffset = kc(m, "0")), t.target = zo(a), t.ariaLabel = zo(M), t.ariaDescription = zo(o), t.ariaHidden = zo(i), t.opacity = $c(P, 1), t.mixBlendMode = kc(v, "normal"), t.imageFilter = kc(x, "none"), t.paintOrder = kc(w, "normal"), t.pointerEvents = kc(b, "auto"), t.shapeRendering = kc(k, "auto"), {
        title: {
            value: n,
            optional: !0,
            filter: null
        },
        href: {
            value: e,
            optional: !0,
            filter: null
        },
        ariaLabel: {
            value: r,
            optional: !0,
            filter: null
        },
        fill: {
            value: R,
            scale: "auto",
            optional: !0
        },
        fillOpacity: {
            value: W,
            scale: "auto",
            optional: !0
        },
        stroke: {
            value: B,
            scale: "auto",
            optional: !0
        },
        strokeOpacity: {
            value: D,
            scale: "auto",
            optional: !0
        },
        strokeWidth: {
            value: V,
            optional: !0
        },
        opacity: {
            value: _,
            scale: "auto",
            optional: !0
        }
    };
}
function sc(t, n) {
    n && t.text((t)=>ec(n[t]));
}
function cc(t, n) {
    n && t.text(([t])=>ec(n[t]));
}
function uc(t, { target: n, tip: e }, { ariaLabel: r, title: o, fill: i, fillOpacity: a, stroke: l, strokeOpacity: s, strokeWidth: c, opacity: u, href: f }) {
    r && wc(t, "aria-label", (t)=>r[t]), i && wc(t, "fill", (t)=>i[t]), a && wc(t, "fill-opacity", (t)=>a[t]), l && wc(t, "stroke", (t)=>l[t]), s && wc(t, "stroke-opacity", (t)=>s[t]), c && wc(t, "stroke-width", (t)=>c[t]), u && wc(t, "opacity", (t)=>u[t]), f && xc(t, (t)=>f[t], n), e || function(t, n) {
        n && t.filter((t)=>Wr2(n[t])).append("title").call(sc, n);
    }(t, o);
}
function fc(t, { target: n, tip: e }, { ariaLabel: r, title: o, fill: i, fillOpacity: a, stroke: l, strokeOpacity: s, strokeWidth: c, opacity: u, href: f }) {
    r && wc(t, "aria-label", ([t])=>r[t]), i && wc(t, "fill", ([t])=>i[t]), a && wc(t, "fill-opacity", ([t])=>a[t]), l && wc(t, "stroke", ([t])=>l[t]), s && wc(t, "stroke-opacity", ([t])=>s[t]), c && wc(t, "stroke-width", ([t])=>c[t]), u && wc(t, "opacity", ([t])=>u[t]), f && xc(t, ([t])=>f[t], n), e || function(t, n) {
        n && t.filter(([t])=>Wr2(n[t])).append("title").call(cc, n);
    }(t, o);
}
function hc(t, n, e) {
    const r = q7(t, (t)=>n[t]);
    return void 0 === e && r.size > 1 + t.length >> 1 && Rl("Warning: the implicit z channel has high cardinality. This may occur when the fill or stroke channel is associated with quantitative data rather than ordinal or categorical data. You can suppress this warning by setting the z option explicitly; if this data represents a single series, set z to null."), r.values();
}
function* dc(t, n, e, r) {
    const { z: o } = e, { z: i } = r, a = function({ ariaLabel: t, title: n, fill: e, fillOpacity: r, stroke: o, strokeOpacity: i, strokeWidth: a, opacity: l, href: s }, { tip: c }) {
        return [
            t,
            c ? void 0 : n,
            e,
            r,
            o,
            i,
            a,
            l,
            s
        ].filter((t)=>void 0 !== t);
    }(r, e), l = [
        ...n,
        ...a
    ];
    for (const n of i ? hc(t, i, o) : [
        t
    ]){
        let t, e;
        t: for (const r of n){
            for (const t of l)if (!Tr2(t[r])) {
                e && e.push(-1);
                continue t;
            }
            if (void 0 !== t) {
                e.push(r);
                for(let n = 0; n < a.length; ++n){
                    if (si1(a[n][r]) !== t[n]) {
                        yield e, t = a.map((t)=>si1(t[r])), e = [
                            r
                        ];
                        continue t;
                    }
                }
            } else e && (yield e), t = a.map((t)=>si1(t[r])), e = [
                r
            ];
        }
        e && (yield e);
    }
}
function pc(t) {
    const n = new WeakMap;
    return (e, r)=>{
        let o = n.get(e);
        if (!o) {
            const i = ac();
            ht2(e.ownerSVGElement).append("clipPath").attr("id", i).call(t, e, r), n.set(e, o = `url(#${i})`);
        }
        return o;
    };
}
const yc = pc((t, n, e)=>{
    const { width: r, height: o, marginLeft: i, marginRight: a, marginTop: l, marginBottom: s } = e;
    t.append("rect").attr("x", i).attr("y", l).attr("width", r - a - i).attr("height", o - l - s);
}), mc = pc((t, n)=>{
    const { projection: e } = n;
    if (!e) throw new Error('the "sphere" clip option requires a projection');
    t.append("path").attr("d", Vr1(e)({
        type: "Sphere"
    }));
});
function gc(t, n, e, r) {
    !function(t, n, e, r) {
        let o;
        const { clip: i = r.clip } = n;
        switch(i){
            case "frame":
                t = Vs("svg:g", r).each(function() {
                    this.appendChild(t.node()), t.node = ()=>this;
                }), o = yc(r, e);
                break;
            case "sphere":
                o = mc(r);
        }
        wc(t, "aria-label", n.ariaLabel), wc(t, "aria-description", n.ariaDescription), wc(t, "aria-hidden", n.ariaHidden), wc(t, "clip-path", o);
    }(t, n, e, r), wc(t, "class", n.className), wc(t, "fill", n.fill), wc(t, "fill-opacity", n.fillOpacity), wc(t, "stroke", n.stroke), wc(t, "stroke-width", n.strokeWidth), wc(t, "stroke-opacity", n.strokeOpacity), wc(t, "stroke-linejoin", n.strokeLinejoin), wc(t, "stroke-linecap", n.strokeLinecap), wc(t, "stroke-miterlimit", n.strokeMiterlimit), wc(t, "stroke-dasharray", n.strokeDasharray), wc(t, "stroke-dashoffset", n.strokeDashoffset), wc(t, "shape-rendering", n.shapeRendering), wc(t, "filter", n.imageFilter), wc(t, "paint-order", n.paintOrder);
    const { pointerEvents: o = !1 === r.pointerSticky ? "none" : void 0 } = n;
    wc(t, "pointer-events", o);
}
function vc(t, n) {
    !function(t, n, e) {
        null != e && t.style(n, e);
    }(t, "mix-blend-mode", n.mixBlendMode), wc(t, "opacity", n.opacity);
}
function xc(t, n, e) {
    t.each(function(t) {
        const r = n(t);
        if (null != r) {
            const t = this.ownerDocument.createElementNS(n5.svg, "a");
            t.setAttribute("fill", "inherit"), t.setAttributeNS(n5.xlink, "href", r), null != e && t.setAttribute("target", e), this.parentNode.insertBefore(t, this).appendChild(this);
        }
    });
}
function wc(t, n, e) {
    null != e && t.attr(n, e);
}
function bc(t, n, { x: e, y: r }, o = rc, i = rc) {
    o += n.dx, i += n.dy, e?.bandwidth && (o += e.bandwidth() / 2), r?.bandwidth && (i += r.bandwidth() / 2), (o || i) && t.attr("transform", `translate(${o},${i})`);
}
function kc(t, n) {
    if ((t = zo(t)) !== n) return t;
}
function $c(t, n) {
    if ((t = Oo(t)) !== n) return t;
}
const Mc = /^-?([_a-z]|[\240-\377]|\\[0-9a-f]{1,6}(\r\n|[ \t\r\n\f])?|\\[^\r\n\f0-9a-f])([_a-z0-9-]|[\240-\377]|\\[0-9a-f]{1,6}(\r\n|[ \t\r\n\f])?|\\[^\r\n\f0-9a-f])*$/i;
function Ac(t) {
    if (void 0 === t) return "plot-d6a7b5";
    if (t = `${t}`, !Mc.test(t)) throw new Error(`invalid class name: ${t}`);
    return t;
}
function Lc(t, n) {
    if ("string" == typeof n) t.property("style", n);
    else if (null != n) for (const e of t)Object.assign(e.style, n);
}
function Ec({ frameAnchor: t }, { width: n, height: e, marginTop: r, marginRight: o, marginBottom: i, marginLeft: a }) {
    return [
        /left$/.test(t) ? a : /right$/.test(t) ? n - o : (a + n - o) / 2,
        /^top/.test(t) ? r : /^bottom/.test(t) ? e - i : (r + e - i) / 2
    ];
}
class zc {
    constructor(t, n = {}, e = {}, r){
        const { facet: o = "auto", facetAnchor: i, fx: a, fy: l, sort: s, dx: c = 0, dy: u = 0, margin: f = 0, marginTop: h = f, marginRight: d = f, marginBottom: p = f, marginLeft: y = f, className: m, clip: g = r?.clip, channels: v, tip: x, render: w } = e;
        if (this.data = t, this.sort = Qo(s) ? s : null, this.initializer = na(e).initializer, this.transform = this.initializer ? e.transform : ta(e).transform, null === o || !1 === o ? this.facet = null : (this.facet = _o(!0 === o ? "include" : o, "facet", [
            "auto",
            "include",
            "exclude",
            "super"
        ]), this.fx = t === ko && "string" == typeof a ? [
            a
        ] : a, this.fy = t === ko && "string" == typeof l ? [
            l
        ] : l), this.facetAnchor = function(t) {
            if (null == t) return null;
            const n = xs.get(`${t}`.toLowerCase());
            if (n) return n;
            throw new Error(`invalid facet anchor: ${t}`);
        }(i), n = Wi1(n), void 0 !== v && (n = {
            ...Nc(v),
            ...n
        }), void 0 !== r && (n = {
            ...lc(this, e, r),
            ...n
        }), this.channels = Object.fromEntries(Object.entries(n).map(([n, e])=>{
            if (Ko(e.value)) {
                const { value: t, label: n = e.label, scale: r = e.scale } = e.value;
                e = {
                    ...e,
                    label: n,
                    scale: r,
                    value: t
                };
            }
            if (t === ko && "string" == typeof e.value) {
                const { value: t } = e;
                e = {
                    ...e,
                    value: [
                        t
                    ]
                };
            }
            return [
                n,
                e
            ];
        }).filter(([t, { value: n, optional: e }])=>{
            if (null != n) return !0;
            if (e) return !1;
            throw new Error(`missing channel value: ${t}`);
        })), this.dx = +c, this.dy = +u, this.marginTop = +h, this.marginRight = +d, this.marginBottom = +p, this.marginLeft = +y, this.clip = ji1(g), this.tip = function(t) {
            return !0 === t ? "xy" : !1 === t || null == t ? null : "string" == typeof t ? _o(t, "tip", [
                "x",
                "y",
                "xy"
            ]) : t;
        }(x), this.className = m ? Ac(m) : null, "super" === this.facet) {
            if (a || l) throw new Error("super-faceting cannot use fx or fy");
            for(const t in this.channels){
                const { scale: e } = n[t];
                if ("x" === e || "y" === e) throw new Error("super-faceting cannot use x or y");
            }
        }
        null != w && (this.render = Sc(w, this.render));
    }
    initialize(t, n, e) {
        let r = Po(this.data);
        void 0 === t && null != r && (t = [
            oi1(r)
        ]);
        const o = t;
        null != this.transform && ({ facets: t, data: r } = this.transform(r, t, e), r = Po(r)), void 0 !== t && (t.original = o);
        const i = Xa(this.channels, r);
        return null != this.sort && function(t, n, e, r, o) {
            const { order: i, reverse: a, reduce: l = !0, limit: s } = o;
            for(const c in o){
                if (!Yi1.has(c)) continue;
                let { value: u, order: f = i, reverse: h = a, reduce: d = l, limit: p = s } = wi1(o[c]);
                const y = u?.startsWith("-");
                if (y && (u = u.slice(1)), f = void 0 === f ? y !== ("width" === u || "height" === u) ? rl : el : nl(f), null == d || !1 === d) continue;
                const m = "fx" === c || "fy" === c ? Ka(n, r[c]) : Ja(e, c);
                if (!m) throw new Error(`missing channel for scale: ${c}`);
                const g = m.value, [v = 0, x = 1 / 0] = bi1(p) ? p : p < 0 ? [
                    p
                ] : [
                    0,
                    p
                ];
                if (null == u) m.domain = ()=>{
                    let t = Array.from(new t1(g));
                    return h && (t = t.reverse()), 0 === v && x === 1 / 0 || (t = t.slice(v, x)), t;
                };
                else {
                    const n = "data" === u ? t : "height" === u ? Qa(e, "y1", "y2") : "width" === u ? Qa(e, "x1", "x2") : tl(e, u, "y" === u ? "y2" : "x" === u ? "x2" : void 0), r = Ma(!0 === d ? "max" : d, n);
                    m.domain = ()=>{
                        let t = L5(oi1(g), (t)=>r.reduceIndex(t, n), (t)=>g[t]);
                        return f && t.sort(f), h && t.reverse(), 0 === v && x === 1 / 0 || (t = t.slice(v, x)), t.map(So);
                    };
                }
            }
        }(r, t, i, n, this.sort), {
            data: r,
            facets: t,
            channels: i
        };
    }
    filter(t, n, e) {
        for(const r in n){
            const { filter: o = Tr2 } = n[r];
            if (null !== o) {
                const n = e[r];
                t = t.filter((t)=>o(n[t]));
            }
        }
        return t;
    }
    project(t, n, e) {
        for(const r in t)if ("x" === t[r].scale && /^x|x$/.test(r)) {
            const o = r.replace(/^x|x$/, "y");
            o in t && "y" === t[o].scale && Fs(r, o, n, e.projection);
        }
    }
    scale(t, n, e) {
        const r = Ga(t, n);
        return e.projection && this.project(t, r, e), r;
    }
}
function Oc(...t) {
    return t.plot = zc.prototype.plot, t;
}
function Sc(t, n) {
    if (null == t) return null === n ? void 0 : n;
    if (null == n) return null === t ? void 0 : t;
    if ("function" != typeof t) throw new TypeError(`invalid render transform: ${t}`);
    if ("function" != typeof n) throw new TypeError(`invalid render transform: ${n}`);
    return function(e, r, o, i, a, l) {
        return t.call(this, e, r, o, i, a, (t, e, r, o, i)=>n.call(this, t, e, r, o, i, l));
    };
}
function Nc(t) {
    return Object.fromEntries(Object.entries(Wi1(t)).map(([t, n])=>(void 0 === (n = "string" == typeof n ? {
            value: n,
            label: t
        } : wi1(n)).filter && null == n.scale && (n = {
            ...n,
            filter: null
        }), [
            t,
            n
        ])));
}
function Cc(t, n) {
    return !0 === t?.tip ? {
        ...t,
        tip: n
    } : Zo(t?.tip) && void 0 === t.tip.pointer ? {
        ...t,
        tip: {
            ...t.tip,
            pointer: n
        }
    } : t;
}
function Tc({ x: t, y: n, fy: e, fx: r }, { projection: o, aspectRatio: i }, { width: a, marginTopDefault: l, marginRightDefault: s, marginBottomDefault: c, marginLeftDefault: u }) {
    const f = e && e.scale.domain().length || 1, h = function(t) {
        if ("function" == typeof t?.stream) return .618;
        if (Zo(t)) {
            let n, e;
            if ({ domain: n, type: t, ...e } = t, null != n && null != t) {
                const r = "string" == typeof t ? Rs(t).type : t, [[o, i], [a, l]] = Vr1(r({
                    ...e,
                    width: 100,
                    height: 100
                })).bounds(n), s = (l - i) / (a - o);
                return s && isFinite(s) ? s < .2 ? .2 : s > 5 ? 5 : s : .618;
            }
        }
        if (null != t) {
            if ("function" != typeof t) {
                const { aspectRatio: n } = Rs(t);
                if (n) return n;
            }
            return .618;
        }
    }(o);
    if (h) {
        const t = (1.1 * f - .1) / (1.1 * (r ? r.scale.domain().length : 1) - .1) * h, n = Math.max(.1, Math.min(10, t));
        return Math.round((a - u - s) * n + l + c);
    }
    const d = n ? us(n) ? n.scale.domain().length || 1 : Math.max(7, 17 / f) : 1;
    if (null != i) {
        if (i = +i, !(isFinite(i) && i > 0)) throw new Error(`invalid aspectRatio: ${i}`);
        const o = Rc("y", n) / (Rc("x", t) * i), f = r ? r.scale.bandwidth() : 1, h = e ? e.scale.bandwidth() : 1;
        return (o * (f * (a - u - s) - t.insetLeft - t.insetRight) + n.insetTop + n.insetBottom) / h + l + c;
    }
    return !(!n && !e) * Math.max(1, Math.min(60, d * f)) * 20 + 30 * !!r + 60;
}
function Rc(t, n) {
    if (!n) throw new Error(`aspectRatio requires ${t} scale`);
    const { type: e, domain: r } = n;
    let o;
    switch(e){
        case "linear":
        case "utc":
        case "time":
            o = Number;
            break;
        case "pow":
            {
                const t = n.scale.exponent();
                o = (n)=>Math.pow(n, t);
                break;
            }
        case "log":
            o = Math.log;
            break;
        case "point":
        case "band":
            return r.length;
        default:
            throw new Error(`unsupported ${t} scale for aspectRatio: ${e}`);
    }
    const [i, a] = T4(r);
    return Math.abs(o(a) - o(i));
}
const Ic = new WeakMap;
function Wc(t, n, { x: e, y: r, px: o, py: i, maxRadius: a = 40, channels: l, render: s, ...c } = {}) {
    return a = +a, null != o && (e ??= null, l = {
        ...l,
        px: {
            value: o,
            scale: "x"
        }
    }), null != i && (r ??= null, l = {
        ...l,
        py: {
            value: i,
            scale: "y"
        }
    }), {
        x: e,
        y: r,
        channels: l,
        ...c,
        render: Sc(function(e, r, o, i, l, s) {
            const c = (l = {
                ...l,
                pointerSticky: !1
            }).ownerSVGElement, { data: u } = l.getMarkState(this);
            let f = Ic.get(c);
            f || Ic.set(c, f = {
                sticky: !1,
                roots: [],
                renders: []
            });
            let h = f.renders.push(C) - 1;
            const { x: d, y: p, fx: y, fy: m } = r;
            let g = y ? y(e.fx) - i.marginLeft : 0, v = m ? m(e.fy) - i.marginTop : 0;
            d?.bandwidth && (g += d.bandwidth() / 2), p?.bandwidth && (v += p.bandwidth() / 2);
            const x = null != e.fi;
            let w;
            if (x) {
                let t = f.facetStates;
                t || (f.facetStates = t = new Map), w = t.get(this), w || t.set(this, w = new Map);
            }
            const [b, k] = Ec(this, i), { px: $, py: M } = o, A = $ ? (t)=>$[t] : Dc(o, b), L = M ? (t)=>M[t] : qc(o, k);
            let E, z, O, S;
            function N(t, n) {
                if (x) {
                    if (S && (S = cancelAnimationFrame(S)), null != t) return w.set(e.fi, n), void (S = requestAnimationFrame(()=>{
                        S = null;
                        for (const [r, o] of w)if (o < n || o === n && r < e.fi) {
                            t = null;
                            break;
                        }
                        C(t);
                    }));
                    w.delete(e.fi);
                }
                C(t);
            }
            function C(t) {
                if (E === t && O === f.sticky) return;
                E = t, O = l.pointerSticky = f.sticky;
                const n = null == E ? [] : [
                    E
                ];
                x && (n.fx = e.fx, n.fy = e.fy, n.fi = e.fi);
                const a = s(n, r, o, i, l);
                if (z) {
                    if (x) {
                        const t = z.parentNode, n = z.getAttribute("transform"), e = a.getAttribute("transform");
                        n ? a.setAttribute("transform", n) : a.removeAttribute("transform"), e ? t.setAttribute("transform", e) : t.removeAttribute("transform"), a.removeAttribute("aria-label"), a.removeAttribute("aria-description"), a.removeAttribute("aria-hidden");
                    }
                    z.replaceWith(a);
                }
                if (f.roots[h] = z = a, !(null == E && w?.size > 1)) {
                    const t = null == E ? null : po(u) ? u[E] : u.get(E);
                    l.dispatchValue(t);
                }
                return a;
            }
            function T(r) {
                if (f.sticky || "mouse" === r.pointerType && 1 === r.buttons) return;
                let [o, l] = mt2(r);
                o -= g, l -= v;
                const s = o < i.marginLeft || o > i.width - i.marginRight ? 1 : t, c = l < i.marginTop || l > i.height - i.marginBottom ? 1 : n;
                let u = null, h = a * a;
                for (const t of e){
                    const n = s * (A(t) - o), e = c * (L(t) - l), r = n * n + e * e;
                    r <= h && (u = t, h = r);
                }
                if (null != u && (1 !== t || 1 !== n)) {
                    const t = A(u) - o, n = L(u) - l;
                    h = t * t + n * n;
                }
                N(u, h);
            }
            return c.addEventListener("pointerenter", T), c.addEventListener("pointermove", T), c.addEventListener("pointerdown", function(t) {
                "mouse" === t.pointerType && null != E && (f.sticky && f.roots.some((n)=>n?.contains(t.target)) || (f.sticky ? (f.sticky = !1, f.renders.forEach((t)=>t(null))) : (f.sticky = !0, C(E)), t.stopImmediatePropagation()));
            }), c.addEventListener("pointerleave", function(t) {
                "mouse" === t.pointerType && (f.sticky || N(null));
            }), C(null);
        }, s)
    };
}
function jc(t) {
    return Wc(1, 1, t);
}
function Bc(t) {
    return Wc(1, .01, t);
}
function Fc(t) {
    return Wc(.01, 1, t);
}
function Dc({ x1: t, x2: n, x: e = t }, r) {
    return t && n ? (e)=>(t[e] + n[e]) / 2 : e ? (t)=>e[t] : ()=>r;
}
function qc({ y1: t, y2: n, y: e = t }, r) {
    return t && n ? (e)=>(t[e] + n[e]) / 2 : e ? (t)=>e[t] : ()=>r;
}
function _c(t) {
    return us(t) && void 0 === t.interval ? void 0 : "tabular-nums";
}
const Pc = Math.PI / 180;
function Vc(t, { marker: n, markerStart: e = n, markerMid: r = n, markerEnd: o = n } = {}) {
    t.markerStart = Hc(e), t.markerMid = Hc(r), t.markerEnd = Hc(o);
}
function Hc(t) {
    if (null == t || !1 === t) return null;
    if (!0 === t) return Xc;
    if ("function" == typeof t) return t;
    switch(`${t}`.toLowerCase()){
        case "none":
            return null;
        case "arrow":
            return Uc("auto");
        case "arrow-reverse":
            return Uc("auto-start-reverse");
        case "dot":
            return Yc;
        case "circle":
        case "circle-fill":
            return Xc;
        case "circle-stroke":
            return Gc;
        case "tick":
            return Zc("auto");
        case "tick-x":
            return Zc(90);
        case "tick-y":
            return Zc(0);
    }
    throw new Error(`invalid marker: ${t}`);
}
function Uc(t) {
    return (n, e)=>Vs("svg:marker", e).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("orient", t).attr("fill", "none").attr("stroke", n).attr("stroke-width", 1.5).attr("stroke-linecap", "round").attr("stroke-linejoin", "round").call((t)=>t.append("path").attr("d", "M-1.5,-3l3,3l-3,3")).node();
}
function Yc(t, n) {
    return Vs("svg:marker", n).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("fill", t).attr("stroke", "none").call((t)=>t.append("circle").attr("r", 2.5)).node();
}
function Xc(t, n) {
    return Vs("svg:marker", n).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("fill", t).attr("stroke", "var(--plot-background)").attr("stroke-width", 1.5).call((t)=>t.append("circle").attr("r", 3)).node();
}
function Gc(t, n) {
    return Vs("svg:marker", n).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("fill", "var(--plot-background)").attr("stroke", t).attr("stroke-width", 1.5).call((t)=>t.append("circle").attr("r", 3)).node();
}
function Zc(t) {
    return (n, e)=>Vs("svg:marker", e).attr("viewBox", "-3 -3 6 6").attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", t).attr("stroke", n).call((t)=>t.append("path").attr("d", "M0,-3v6")).node();
}
let Jc = 0;
function Kc(t, n, { stroke: e }, r) {
    return eu(t, n, e && ((t)=>e[t]), null, r);
}
function Qc(t, n, { stroke: e, z: r }, o) {
    return eu(t, n, e && (([t])=>e[t]), r, o);
}
const tu = 1, nu = 2;
function eu(t, { markerStart: n, markerMid: e, markerEnd: r, stroke: o }, i = ()=>o, a, l) {
    if (!n && !e && !r) return;
    const s = new Map, c = a && function(t, n) {
        const e = new Uint8Array(n.length), r = t.data().filter((t)=>t.length > 1), o = r.length;
        for(let t = 0, i = Hs; t < o; ++t){
            const o = r[t];
            if (o.length > 1) {
                const t = o[0];
                i !== (i = si1(n[t])) && (e[t] |= tu);
            }
        }
        for(let t = o - 1, i = Hs; t >= 0; --t){
            const o = r[t];
            if (o.length > 1) {
                const t = o[0];
                i !== (i = si1(n[t])) && (e[t] |= nu);
            }
        }
        return ([t])=>e[t];
    }(t, a);
    function u(t, n, e) {
        return function(r) {
            if (e && !e(r)) return;
            const o = i(r);
            let a = s.get(n);
            a || s.set(n, a = new Map);
            let c = a.get(o);
            if (!c) {
                const t = this.parentNode.insertBefore(n(o, l), this), e = "plot-marker-" + ++Jc;
                t.setAttribute("id", e), a.set(o, c = `url(#${e})`);
            }
            this.setAttribute(t, c);
        };
    }
    n && t.each(u("marker-start", n, c && ((t)=>c(t) & 1))), e && c && t.each(u("marker-start", e, (t)=>!(c(t) & 1))), e && t.each(u("marker-mid", e)), r && t.each(u("marker-end", r, c && ((t)=>c(t) & 2)));
}
function ru({ inset: t, insetLeft: n, insetRight: e, ...r } = {}) {
    return [n, e] = iu(t, n, e), {
        inset: t,
        insetLeft: n,
        insetRight: e,
        ...r
    };
}
function ou({ inset: t, insetTop: n, insetBottom: e, ...r } = {}) {
    return [n, e] = iu(t, n, e), {
        inset: t,
        insetTop: n,
        insetBottom: e,
        ...r
    };
}
function iu(t, n, e) {
    return void 0 === t && void 0 === n && void 0 === e ? rc ? [
        1,
        0
    ] : [
        .5,
        .5
    ] : [
        n,
        e
    ];
}
function au(t, { interval: n }) {
    return (t = {
        ...wi1(t)
    }).interval = mi1(void 0 === t.interval ? n : t.interval), t;
}
function lu(t, n, e, r) {
    const { [t]: o, [`${t}1`]: i, [`${t}2`]: a } = e, { value: l, interval: s } = au(o, e);
    if (null == l || null == s && !r) return e;
    const c = hi1(o);
    if (null == s) {
        let n;
        const o = {
            transform: (t)=>n || (n = vo(t, l)),
            label: c
        };
        return {
            ...e,
            [t]: void 0,
            [`${t}1`]: void 0 === i ? o : i,
            [`${t}2`]: void 0 !== a || i === a && r ? a : o
        };
    }
    let u, f;
    function h(t) {
        return void 0 !== f && t === u ? f : f = Ho(vo(u = t, l), (t)=>s.floor(t));
    }
    return n({
        ...e,
        [t]: void 0,
        [`${t}1`]: void 0 === i ? {
            transform: h,
            label: c
        } : i,
        [`${t}2`]: void 0 === a ? {
            transform: (t)=>h(t).map((t)=>s.offset(t)),
            label: c
        } : a
    });
}
function su(t, n, e) {
    const { [t]: r } = e, { value: o, interval: i } = au(r, e);
    return null == o || null == i ? e : n({
        ...e,
        [t]: {
            label: hi1(r),
            transform: (t)=>{
                const n = Ho(vo(t, o), (t)=>i.floor(t)), e = n.map((t)=>i.offset(t));
                return n.map(Mi1(n) ? (t, n)=>null == t || isNaN(t = +t) || null == (n = e[n]) || isNaN(n = +n) ? void 0 : new Date((t + n) / 2) : (t, n)=>null == t || null == (n = e[n]) ? NaN : (+t + +n) / 2);
            }
        }
    });
}
function cu(t = {}) {
    return lu("x", ru, t, !0);
}
function uu(t = {}) {
    return lu("y", ou, t, !0);
}
function fu(t = {}) {
    return lu("x", ru, t);
}
function hu(t = {}) {
    return lu("y", ou, t);
}
function du(t = {}) {
    return su("x", ru, t);
}
function pu(t = {}) {
    return su("y", ou, t);
}
const yu = {
    ariaLabel: "rule",
    fill: null,
    stroke: "currentColor"
};
class mu extends zc {
    constructor(t, n = {}){
        const { x: e, y1: r, y2: o, inset: i = 0, insetTop: a = i, insetBottom: l = i } = n;
        super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y1: {
                value: r,
                scale: "y",
                optional: !0
            },
            y2: {
                value: o,
                scale: "y",
                optional: !0
            }
        }, Cc(n, "x"), yu), this.insetTop = Oo(a), this.insetBottom = Oo(l), Vc(this, n);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y1: s, y2: c } = e, { width: u, height: f, marginTop: h, marginRight: d, marginLeft: p, marginBottom: y } = r, { insetTop: m, insetBottom: g } = this;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i
        }, rc, 0).call((n)=>n.selectAll().data(t).enter().append("line").call(vc, this).attr("x1", l ? (t)=>l[t] : (p + u - d) / 2).attr("x2", l ? (t)=>l[t] : (p + u - d) / 2).attr("y1", s && !hs(a) ? (t)=>s[t] + m : h + m).attr("y2", c && !hs(a) ? a.bandwidth ? (t)=>c[t] + a.bandwidth() - g : (t)=>c[t] - g : f - y - g).call(uc, this, e).call(Kc, this, e, o)).node();
    }
}
class gu extends zc {
    constructor(t, n = {}){
        const { x1: e, x2: r, y: o, inset: i = 0, insetRight: a = i, insetLeft: l = i } = n;
        super(t, {
            y: {
                value: o,
                scale: "y",
                optional: !0
            },
            x1: {
                value: e,
                scale: "x",
                optional: !0
            },
            x2: {
                value: r,
                scale: "x",
                optional: !0
            }
        }, Cc(n, "y"), yu), this.insetRight = Oo(a), this.insetLeft = Oo(l), Vc(this, n);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { y: l, x1: s, x2: c } = e, { width: u, height: f, marginTop: h, marginRight: d, marginLeft: p, marginBottom: y } = r, { insetLeft: m, insetRight: g } = this;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            y: l && a
        }, 0, rc).call((n)=>n.selectAll().data(t).enter().append("line").call(vc, this).attr("x1", s && !hs(i) ? (t)=>s[t] + m : p + m).attr("x2", c && !hs(i) ? i.bandwidth ? (t)=>c[t] + i.bandwidth() - g : (t)=>c[t] - g : u - d - g).attr("y1", l ? (t)=>l[t] : (h + f - y) / 2).attr("y2", l ? (t)=>l[t] : (h + f - y) / 2).call(uc, this, e).call(Kc, this, e, o)).node();
    }
}
function vu(t, n) {
    let { x: e = Ao, y: r, y1: o, y2: i, ...a } = hu(n);
    return [o, i] = wu(r, o, i), new mu(t, {
        ...a,
        x: e,
        y1: o,
        y2: i
    });
}
function xu(t, n) {
    let { y: e = Ao, x: r, x1: o, x2: i, ...a } = fu(n);
    return [o, i] = wu(r, o, i), new gu(t, {
        ...a,
        y: e,
        x1: o,
        x2: i
    });
}
function wu(t, n, e) {
    if (null == t) {
        if (void 0 === n) {
            if (void 0 !== e) return [
                0,
                e
            ];
        } else if (void 0 === e) return [
            0,
            n
        ];
    } else {
        if (void 0 === n) return void 0 === e ? [
            0,
            t
        ] : [
            t,
            e
        ];
        if (void 0 === e) return [
            t,
            n
        ];
    }
    return [
        n,
        e
    ];
}
function bu(t, ...n) {
    let e = n.length;
    for(let r = 0, o = !0; r < e; ++r)"function" != typeof n[r] && (o && (t = t.slice(), o = !1), t.splice(r, 2, t[r] + n[r] + t[r + 1]), n.splice(r, 1), --r, --e);
    return (r)=>{
        let o = t[0];
        for(let i = 0; i < e; ++i)o += n[i](r) + t[i + 1];
        return o;
    };
}
const ku = {
    ariaLabel: "text",
    strokeLinejoin: "round",
    strokeWidth: 3,
    paintOrder: "stroke"
};
class $u extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, text: o = bi1(t) && ki1(t) ? Ao : Mo, frameAnchor: i, textAnchor: a = /right$/i.test(i) ? "end" : /left$/i.test(i) ? "start" : "middle", lineAnchor: l = /^top/i.test(i) ? "top" : /^bottom/i.test(i) ? "bottom" : "middle", lineHeight: s = 1, lineWidth: c = 1 / 0, textOverflow: u, monospace: f, fontFamily: h = f ? "ui-monospace, monospace" : void 0, fontSize: d, fontStyle: p, fontVariant: y, fontWeight: m, rotate: g } = n, [v, x] = Do(g, 0), [w, b] = function(t) {
            return null == t || "number" == typeof t ? [
                void 0,
                t
            ] : "string" != typeof t ? [
                t,
                void 0
            ] : (t = t.trim().toLowerCase(), Su.has(t) || /^[+-]?\d*\.?\d+(e[+-]?\d+)?(\w*|%)$/.test(t) ? [
                void 0,
                t
            ] : [
                t,
                void 0
            ]);
        }(d);
        var k;
        if (super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y: {
                value: r,
                scale: "y",
                optional: !0
            },
            fontSize: {
                value: w,
                optional: !0
            },
            rotate: {
                value: (k = v, null == k ? null : {
                    transform: (t)=>vo(t, k, Float64Array),
                    label: hi1(k)
                }),
                optional: !0
            },
            text: {
                value: o,
                filter: Wr2,
                optional: !0
            }
        }, n, ku), this.rotate = x, this.textAnchor = kc(a, "middle"), this.lineAnchor = _o(l, "lineAnchor", [
            "top",
            "middle",
            "bottom"
        ]), this.lineHeight = +s, this.lineWidth = +c, this.textOverflow = Mu(u), this.monospace = !!f, this.fontFamily = zo(h), this.fontSize = b, this.fontStyle = zo(p), this.fontVariant = zo(y), this.fontWeight = zo(m), this.frameAnchor = Ii1(i), !(this.lineWidth >= 0)) throw new Error(`invalid lineWidth: ${c}`);
        this.splitLines = Iu(this), this.clipLine = Wu(this);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, rotate: c, text: u, title: f, fontSize: h } = e, { rotate: d } = this, [p, y] = Ec(this, r);
        return Vs("svg:g", o).call(gc, this, r, o).call(Ou, this, u, r).call(bc, this, {
            x: l && i,
            y: s && a
        }).call((n)=>n.selectAll().data(t).enter().append("text").call(vc, this).call(Au, this, u, f).attr("transform", bu`translate(${l ? (t)=>l[t] : p},${s ? (t)=>s[t] : y})${c ? (t)=>` rotate(${c[t]})` : d ? ` rotate(${d})` : ""}`).call(wc, "font-size", h && ((t)=>h[t])).call(uc, this, e)).node();
    }
}
function Mu(t) {
    return null == t ? null : _o(t, "textOverflow", [
        "clip",
        "ellipsis",
        "clip-start",
        "clip-end",
        "ellipsis-start",
        "ellipsis-middle",
        "ellipsis-end"
    ]).replace(/^(clip|ellipsis)$/, "$1-end");
}
function Au(t, n, e, r) {
    if (!e) return;
    const { lineAnchor: o, lineHeight: i, textOverflow: a, splitLines: l, clipLine: s } = n;
    t.each(function(t) {
        const n = l(ec(e[t]) ?? "").map(s), c = n.length, u = "top" === o ? .71 : "bottom" === o ? 1 - c : (164 - 100 * c) / 200;
        if (c > 1) {
            let t = 0;
            for(let e = 0; e < c; ++e){
                if (++t, !n[e]) continue;
                const r = this.ownerDocument.createElementNS(n5.svg, "tspan");
                r.setAttribute("x", 0), e === t - 1 ? r.setAttribute("y", (u + e) * i + "em") : r.setAttribute("dy", t * i + "em"), r.textContent = n[e], this.appendChild(r), t = 0;
            }
        } else u && this.setAttribute("y", u * i + "em"), this.textContent = n[0];
        if (a && !r && n[0] !== e[t]) {
            const n = this.ownerDocument.createElementNS(n5.svg, "title");
            n.textContent = e[t], this.appendChild(n);
        }
    });
}
function Lu(t, { x: n, y: e, ...r } = {}) {
    return void 0 === r.frameAnchor && ([n, e] = ni1(n, e)), new $u(t, {
        ...r,
        x: n,
        y: e
    });
}
function Eu(t, { x: n = Ao, ...e } = {}) {
    return new $u(t, pu({
        ...e,
        x: n
    }));
}
function zu(t, { y: n = Ao, ...e } = {}) {
    return new $u(t, du({
        ...e,
        y: n
    }));
}
function Ou(t, n, e) {
    wc(t, "text-anchor", n.textAnchor), wc(t, "font-family", n.fontFamily), wc(t, "font-size", n.fontSize), wc(t, "font-style", n.fontStyle), wc(t, "font-variant", void 0 === n.fontVariant ? function(t) {
        return t && (Ei1(t) || Mi1(t)) ? "tabular-nums" : void 0;
    }(e) : n.fontVariant), wc(t, "font-weight", n.fontWeight);
}
const Su = new Set([
    "inherit",
    "initial",
    "revert",
    "unset",
    "xx-small",
    "x-small",
    "small",
    "medium",
    "large",
    "x-large",
    "xx-large",
    "xxx-large",
    "larger",
    "smaller"
]);
function Nu(t, n, e) {
    const r = [];
    let o, i = 0;
    for (const [a, l, s] of function*(t) {
        let n = 0, e = 0;
        const r = t.length;
        for(; e < r;){
            let r = 1;
            switch(t[e]){
                case "­":
                case "-":
                    ++e, yield [
                        n,
                        e,
                        !1
                    ], n = e;
                    break;
                case " ":
                    for(yield [
                        n,
                        e,
                        !1
                    ]; " " === t[++e];);
                    n = e;
                    break;
                case "\r":
                    "\n" === t[e + 1] && ++r;
                case "\n":
                    yield [
                        n,
                        e,
                        !0
                    ], e += r, n = e;
                    break;
                default:
                    ++e;
            }
        }
        yield [
            n,
            e,
            !0
        ];
    }(t))void 0 === o && (o = a), i > o && e(t, o, l) > n && (r.push(t.slice(o, i) + ("­" === t[i - 1] ? "-" : "")), o = a), s ? (r.push(t.slice(o, l)), o = void 0) : i = l;
    return r;
}
const Cu = {
    a: 56,
    b: 63,
    c: 57,
    d: 63,
    e: 58,
    f: 37,
    g: 62,
    h: 60,
    i: 26,
    j: 26,
    k: 55,
    l: 26,
    m: 88,
    n: 60,
    o: 60,
    p: 62,
    q: 62,
    r: 39,
    s: 54,
    t: 38,
    u: 60,
    v: 55,
    w: 79,
    x: 54,
    y: 55,
    z: 55,
    A: 69,
    B: 67,
    C: 73,
    D: 74,
    E: 61,
    F: 58,
    G: 76,
    H: 75,
    I: 28,
    J: 55,
    K: 67,
    L: 58,
    M: 89,
    N: 75,
    O: 78,
    P: 65,
    Q: 78,
    R: 67,
    S: 65,
    T: 65,
    U: 75,
    V: 69,
    W: 98,
    X: 69,
    Y: 67,
    Z: 67,
    0: 64,
    1: 48,
    2: 62,
    3: 64,
    4: 66,
    5: 63,
    6: 65,
    7: 58,
    8: 65,
    9: 65,
    " ": 29,
    "!": 32,
    '"': 49,
    "'": 31,
    "(": 39,
    ")": 39,
    ",": 31,
    "-": 48,
    ".": 31,
    "/": 32,
    ":": 31,
    ";": 31,
    "?": 52,
    "‘": 31,
    "’": 31,
    "“": 47,
    "”": 47,
    "…": 82
};
function Tu(t, n = 0, e = t.length) {
    let r = 0;
    for(let o = n; o < e; o = Pu(t, o))r += Cu[t[o]] ?? (Hu(t, o) ? 120 : Cu.e);
    return r;
}
function Ru(t, n = 0, e = t.length) {
    let r = 0;
    for(let o = n; o < e; o = Pu(t, o))r += Hu(t, o) ? 126 : 63;
    return r;
}
function Iu({ monospace: t, lineWidth: n, textOverflow: e }) {
    if (null != e || n == 1 / 0) return (t)=>t.split(/\r\n?|\n/g);
    const r = t ? Ru : Tu, o = 100 * n;
    return (t)=>Nu(t, o, r);
}
function Wu({ monospace: t, lineWidth: n, textOverflow: e }) {
    if (null == e || n == 1 / 0) return (t)=>t;
    const r = t ? Ru : Tu, o = 100 * n;
    switch(e){
        case "clip-start":
            return (t)=>Du(t, o, r, "");
        case "clip-end":
            return (t)=>Fu(t, o, r, "");
        case "ellipsis-start":
            return (t)=>Du(t, o, r, ju);
        case "ellipsis-middle":
            return (t)=>(function(t, n, e, r) {
                    t = t.trim();
                    const o = e(t);
                    if (o <= n) return t;
                    const i = e(r) / 2, [a, l] = Bu(t, n / 2, e, i), [s] = Bu(t, o - n / 2 - l + i, e, -i);
                    return s < 0 ? r : t.slice(0, a).trimEnd() + r + t.slice(Pu(t, s)).trimStart();
                })(t, o, r, ju);
        case "ellipsis-end":
            return (t)=>Fu(t, o, r, ju);
    }
}
const ju = "…";
function Bu(t, n, e, r) {
    const o = [];
    let i = 0;
    for(let a = 0, l = 0, s = t.length; a < s; a = l){
        l = Pu(t, a);
        const s = e(t, a, l);
        if (i + s > n) {
            for(i += r; i > n && a > 0;)l = a, a = o.pop(), i -= e(t, a, l);
            return [
                a,
                n - i
            ];
        }
        i += s, o.push(a);
    }
    return [
        -1,
        0
    ];
}
function Fu(t, n, e, r) {
    t = t.trim();
    const o = e(r), [i] = Bu(t, n, e, o);
    return i < 0 ? t : t.slice(0, i).trimEnd() + r;
}
function Du(t, n, e, r) {
    const o = e(t = t.trim());
    if (o <= n) return t;
    const i = e(r), [a] = Bu(t, o - n + i, e, -i);
    return a < 0 ? r : r + t.slice(Pu(t, a)).trimStart();
}
const qu = /[\p{Combining_Mark}\p{Emoji_Modifier}]+/uy, _u = /\p{Extended_Pictographic}/uy;
function Pu(t, n) {
    return n += function(t, n) {
        const e = t.charCodeAt(n);
        if (e >= 55296 && e < 56320) {
            const e = t.charCodeAt(n + 1);
            return e >= 56320 && e < 57344;
        }
        return !1;
    }(t, n) ? 2 : 1, function(t, n) {
        return !Vu(t, n) && (qu.lastIndex = n, qu.test(t));
    }(t, n) && (n = qu.lastIndex), function(t, n) {
        return 8205 === t.charCodeAt(n);
    }(t, n) ? Pu(t, n + 1) : n;
}
function Vu(t, n) {
    return t.charCodeAt(n) < 128;
}
function Hu(t, n) {
    return !Vu(t, n) && (_u.lastIndex = n, _u.test(t));
}
const Uu = {
    ariaLabel: "vector",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinejoin: "round",
    strokeLinecap: "round"
}, Yu = 3.5, Xu = 5 * Yu, Gu = {
    draw (t, n, e) {
        const r = n * e / Xu;
        t.moveTo(0, 0), t.lineTo(0, -n), t.moveTo(-r, r - n), t.lineTo(0, -n), t.lineTo(r, r - n);
    }
}, Zu = {
    draw (t, n, e) {
        t.moveTo(-e, 0), t.lineTo(0, -n), t.lineTo(e, 0);
    }
}, Ju = new Map([
    [
        "arrow",
        Gu
    ],
    [
        "spike",
        Zu
    ]
]);
class Ku extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, r: o = 3.5, length: i, rotate: a, shape: l = Gu, anchor: s = "middle", frameAnchor: c } = n, [u, f] = Do(i, 12), [h, d] = Do(a, 0);
        super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y: {
                value: r,
                scale: "y",
                optional: !0
            },
            length: {
                value: u,
                scale: "length",
                optional: !0
            },
            rotate: {
                value: h,
                optional: !0
            }
        }, n, Uu), this.r = +o, this.length = f, this.rotate = d, this.shape = function(t) {
            if (function(t) {
                return t && "function" == typeof t.draw;
            }(t)) return t;
            const n = Ju.get(`${t}`.toLowerCase());
            if (n) return n;
            throw new Error(`invalid shape: ${t}`);
        }(l), this.anchor = _o(s, "anchor", [
            "start",
            "middle",
            "end"
        ]), this.frameAnchor = Ii1(c);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, length: c, rotate: u } = e, { length: f, rotate: h, anchor: d, shape: p, r: y } = this, [m, g] = Ec(this, r);
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i,
            y: s && a
        }).call((n)=>n.selectAll().data(t).enter().append("path").call(vc, this).attr("transform", bu`translate(${l ? (t)=>l[t] : m},${s ? (t)=>s[t] : g})${u ? (t)=>` rotate(${u[t]})` : h ? ` rotate(${h})` : ""}${"start" === d ? "" : "end" === d ? c ? (t)=>` translate(0,${c[t]})` : ` translate(0,${f})` : c ? (t)=>` translate(0,${c[t] / 2})` : ` translate(0,${f / 2})`}`).attr("d", c ? (t)=>{
                const n = $16();
                return p.draw(n, c[t], y), n;
            } : (()=>{
                const t = $16();
                return p.draw(t, f, y), t;
            })()).call(uc, this, e)).node();
    }
}
function Qu(t, n = {}) {
    let { x: e, y: r, ...o } = n;
    return void 0 === n.frameAnchor && ([e, r] = ni1(e, r)), new Ku(t, {
        ...o,
        x: e,
        y: r
    });
}
function tf1(t, n = {}) {
    const { x: e = Ao, ...r } = n;
    return new Ku(t, {
        ...r,
        x: e
    });
}
function nf1(t, n = {}) {
    const { y: e = Ao, ...r } = n;
    return new Ku(t, {
        ...r,
        y: e
    });
}
function ef1(t, n = {}) {
    const { shape: e = Zu, stroke: r = Uu.stroke, strokeWidth: o = 1, fill: i = r, fillOpacity: a = .3, anchor: l = "start", ...s } = n;
    return Qu(t, {
        ...s,
        shape: e,
        stroke: r,
        strokeWidth: o,
        fill: i,
        fillOpacity: a,
        anchor: l
    });
}
function rf1(t, n) {
    return arguments.length < 2 && !bi1(t) && (n = t, t = null), void 0 === n && (n = {}), [
        t,
        n
    ];
}
function of1({ anchor: t } = {}, n) {
    return void 0 === t ? n[0] : _o(t, "anchor", n);
}
function af1(t) {
    return of1(t, [
        "left",
        "right"
    ]);
}
function lf1(t) {
    return of1(t, [
        "right",
        "left"
    ]);
}
function sf1(t) {
    return of1(t, [
        "bottom",
        "top"
    ]);
}
function cf1(t) {
    return of1(t, [
        "top",
        "bottom"
    ]);
}
function uf1() {
    const [t, n] = rf1(...arguments);
    return pf1("y", af1(n), t, n);
}
function ff1() {
    const [t, n] = rf1(...arguments);
    return pf1("fy", lf1(n), t, n);
}
function hf1() {
    const [t, n] = rf1(...arguments);
    return yf1("x", sf1(n), t, n);
}
function df1() {
    const [t, n] = rf1(...arguments);
    return yf1("fx", cf1(n), t, n);
}
function pf1(t, n, e, { color: r = "currentColor", opacity: o = 1, stroke: i = r, strokeOpacity: a = o, strokeWidth: l = 1, fill: s = r, fillOpacity: c = o, textAnchor: u, textStroke: f, textStrokeOpacity: h, textStrokeWidth: d, tickSize: p = "y" === t ? 6 : 0, tickPadding: y, tickRotate: m, x: g, margin: v, marginTop: x = void 0 === v ? 20 : v, marginRight: w = void 0 === v ? "right" === n ? 40 : 0 : v, marginBottom: b = void 0 === v ? 20 : v, marginLeft: k = void 0 === v ? "left" === n ? 40 : 0 : v, label: $, labelAnchor: M, labelArrow: A, labelOffset: L, ...E }) {
    return p = Oo(p), y = Oo(y), m = Oo(m), void 0 !== M && (M = _o(M, "labelAnchor", [
        "center",
        "top",
        "bottom"
    ])), A = Rf1(A), Oc(p && !Ci1(i) ? function(t, n, e, { strokeWidth: r = 1, strokeLinecap: o = null, strokeLinejoin: i = null, facetAnchor: a = n + ("y" === t ? "-empty" : ""), frameAnchor: l = n, tickSize: s, inset: c = 0, insetLeft: u = c, insetRight: f = c, dx: h = 0, y: d = "y" === t ? void 0 : null, ...p }) {
        return Mf1(nf1, t, e, {
            ariaLabel: `${t}-axis tick`,
            ariaHidden: !0
        }, {
            strokeWidth: r,
            strokeLinecap: o,
            strokeLinejoin: i,
            facetAnchor: a,
            frameAnchor: l,
            y: d,
            ...p,
            dx: "left" === n ? +h - rc + +u : +h + rc - f,
            anchor: "start",
            length: s,
            shape: "left" === n ? Sf1 : Nf
        });
    }(t, n, e, {
        stroke: i,
        strokeOpacity: a,
        strokeWidth: l,
        tickSize: p,
        tickPadding: y,
        tickRotate: m,
        x: g,
        ...E
    }) : null, Ci1(s) ? null : function(t, n, e, { facetAnchor: r = n + ("y" === t ? "-empty" : ""), frameAnchor: o = n, tickSize: i, tickRotate: a = 0, tickPadding: l = Math.max(3, 9 - i) + (Math.abs(a) > 60 ? 4 * Math.cos(a * Pc) : 0), text: s, textAnchor: c = Math.abs(a) > 60 ? "middle" : "left" === n ? "end" : "start", lineAnchor: u = a > 60 ? "top" : a < -60 ? "bottom" : "middle", fontVariant: f, inset: h = 0, insetLeft: d = h, insetRight: p = h, dx: y = 0, y: m = "y" === t ? void 0 : null, ...g }) {
        return Mf1(zu, t, e, {
            ariaLabel: `${t}-axis tick label`
        }, {
            facetAnchor: r,
            frameAnchor: o,
            text: s,
            textAnchor: c,
            lineAnchor: u,
            fontVariant: f,
            rotate: a,
            y: m,
            ...g,
            dx: "left" === n ? +y - i - l + +d : +y + +i + +l - p
        }, function(t, e, r, o, i) {
            void 0 === f && (this.fontVariant = Cf1(t)), void 0 === s && (i.text = Af1(t, e, r, o, n));
        });
    }(t, n, e, {
        fill: s,
        fillOpacity: c,
        stroke: f,
        strokeOpacity: h,
        strokeWidth: d,
        textAnchor: u,
        tickSize: p,
        tickPadding: y,
        tickRotate: m,
        x: g,
        marginTop: x,
        marginRight: w,
        marginBottom: b,
        marginLeft: k,
        ...E
    }), Ci1(s) || null === $ ? null : Lu([], $f({
        fill: s,
        fillOpacity: c,
        ...E
    }, function(e, r, o, i, a) {
        const l = i[t], { marginTop: s, marginRight: c, marginBottom: u, marginLeft: f } = "y" === t && a.inset || a, h = M ?? (l.bandwidth ? "center" : "top"), d = L ?? ("right" === n ? c : f) - 3;
        return "center" === h ? (this.textAnchor = void 0, this.lineAnchor = "right" === n ? "bottom" : "top", this.frameAnchor = n, this.rotate = -90) : (this.textAnchor = "right" === n ? "end" : "start", this.lineAnchor = h, this.frameAnchor = `${h}-${n}`, this.rotate = 0), this.dy = "top" === h ? 3 - s : "bottom" === h ? u - 3 : 0, this.dx = "right" === n ? d : -d, this.ariaLabel = `${t}-axis label`, {
            facets: [
                [
                    0
                ]
            ],
            channels: {
                text: {
                    value: [
                        Tf(t, l, {
                            anchor: n,
                            label: $,
                            labelAnchor: h,
                            labelArrow: A
                        })
                    ]
                }
            }
        };
    })));
}
function yf1(t, n, e, { color: r = "currentColor", opacity: o = 1, stroke: i = r, strokeOpacity: a = o, strokeWidth: l = 1, fill: s = r, fillOpacity: c = o, textAnchor: u, textStroke: f, textStrokeOpacity: h, textStrokeWidth: d, tickSize: p = "x" === t ? 6 : 0, tickPadding: y, tickRotate: m, y: g, margin: v, marginTop: x = void 0 === v ? "top" === n ? 30 : 0 : v, marginRight: w = void 0 === v ? 20 : v, marginBottom: b = void 0 === v ? "bottom" === n ? 30 : 0 : v, marginLeft: k = void 0 === v ? 20 : v, label: $, labelAnchor: M, labelArrow: A, labelOffset: L, ...E }) {
    return p = Oo(p), y = Oo(y), m = Oo(m), void 0 !== M && (M = _o(M, "labelAnchor", [
        "center",
        "left",
        "right"
    ])), A = Rf1(A), Oc(p && !Ci1(i) ? function(t, n, e, { strokeWidth: r = 1, strokeLinecap: o = null, strokeLinejoin: i = null, facetAnchor: a = n + ("x" === t ? "-empty" : ""), frameAnchor: l = n, tickSize: s, inset: c = 0, insetTop: u = c, insetBottom: f = c, dy: h = 0, x: d = "x" === t ? void 0 : null, ...p }) {
        return Mf1(tf1, t, e, {
            ariaLabel: `${t}-axis tick`,
            ariaHidden: !0
        }, {
            strokeWidth: r,
            strokeLinejoin: i,
            strokeLinecap: o,
            facetAnchor: a,
            frameAnchor: l,
            x: d,
            ...p,
            dy: "bottom" === n ? +h - rc - f : +h + rc + +u,
            anchor: "start",
            length: s,
            shape: "bottom" === n ? zf : Of1
        });
    }(t, n, e, {
        stroke: i,
        strokeOpacity: a,
        strokeWidth: l,
        tickSize: p,
        tickPadding: y,
        tickRotate: m,
        y: g,
        ...E
    }) : null, Ci1(s) ? null : function(t, n, e, { facetAnchor: r = n + ("x" === t ? "-empty" : ""), frameAnchor: o = n, tickSize: i, tickRotate: a = 0, tickPadding: l = Math.max(3, 9 - i) + (Math.abs(a) >= 10 ? 4 * Math.cos(a * Pc) : 0), text: s, textAnchor: c = Math.abs(a) >= 10 ? a < 0 ^ "bottom" === n ? "start" : "end" : "middle", lineAnchor: u = Math.abs(a) >= 10 ? "middle" : "bottom" === n ? "top" : "bottom", fontVariant: f, inset: h = 0, insetTop: d = h, insetBottom: p = h, dy: y = 0, x: m = "x" === t ? void 0 : null, ...g }) {
        return Mf1(Eu, t, e, {
            ariaLabel: `${t}-axis tick label`
        }, {
            facetAnchor: r,
            frameAnchor: o,
            text: void 0 === s ? null : s,
            textAnchor: c,
            lineAnchor: u,
            fontVariant: f,
            rotate: a,
            x: m,
            ...g,
            dy: "bottom" === n ? +y + +i + +l - p : +y - i - l + +d
        }, function(t, e, r, o, i) {
            void 0 === f && (this.fontVariant = Cf1(t)), void 0 === s && (i.text = Af1(t, e, r, o, n));
        });
    }(t, n, e, {
        fill: s,
        fillOpacity: c,
        stroke: f,
        strokeOpacity: h,
        strokeWidth: d,
        textAnchor: u,
        tickSize: p,
        tickPadding: y,
        tickRotate: m,
        y: g,
        marginTop: x,
        marginRight: w,
        marginBottom: b,
        marginLeft: k,
        ...E
    }), Ci1(s) || null === $ ? null : Lu([], $f({
        fill: s,
        fillOpacity: c,
        ...E
    }, function(e, r, o, i, a) {
        const l = i[t], { marginTop: s, marginRight: c, marginBottom: u, marginLeft: f } = "x" === t && a.inset || a, h = M ?? (l.bandwidth ? "center" : "right"), d = L ?? ("top" === n ? s : u) - 3;
        return "center" === h ? (this.frameAnchor = n, this.textAnchor = void 0) : (this.frameAnchor = `${n}-${h}`, this.textAnchor = "right" === h ? "end" : "start"), this.lineAnchor = n, this.dy = "top" === n ? -d : d, this.dx = "right" === h ? c - 3 : "left" === h ? 3 - f : 0, this.ariaLabel = `${t}-axis label`, {
            facets: [
                [
                    0
                ]
            ],
            channels: {
                text: {
                    value: [
                        Tf(t, l, {
                            anchor: n,
                            label: $,
                            labelAnchor: h,
                            labelArrow: A
                        })
                    ]
                }
            }
        };
    })));
}
function mf1() {
    const [t, n] = rf1(...arguments);
    return wf1("y", af1(n), t, n);
}
function gf1() {
    const [t, n] = rf1(...arguments);
    return wf1("fy", lf1(n), t, n);
}
function vf1() {
    const [t, n] = rf1(...arguments);
    return bf1("x", sf1(n), t, n);
}
function xf1() {
    const [t, n] = rf1(...arguments);
    return bf1("fx", cf1(n), t, n);
}
function wf1(t, n, e, { y: r = "y" === t ? void 0 : null, x: o = null, x1: i = "left" === n ? o : null, x2: a = "right" === n ? o : null, ...l }) {
    return Mf1(xu, t, e, {
        ariaLabel: `${t}-grid`,
        ariaHidden: !0
    }, {
        y: r,
        x1: i,
        x2: a,
        ...kf(l)
    });
}
function bf1(t, n, e, { x: r = "x" === t ? void 0 : null, y: o = null, y1: i = "top" === n ? o : null, y2: a = "bottom" === n ? o : null, ...l }) {
    return Mf1(vu, t, e, {
        ariaLabel: `${t}-grid`,
        ariaHidden: !0
    }, {
        x: r,
        y1: i,
        y2: a,
        ...kf(l)
    });
}
function kf({ color: t = "currentColor", opacity: n = .1, stroke: e = t, strokeOpacity: r = n, strokeWidth: o = 1, ...i }) {
    return {
        stroke: e,
        strokeOpacity: r,
        strokeWidth: o,
        ...i
    };
}
function $f({ fill: t, fillOpacity: n, fontFamily: e, fontSize: r, fontStyle: o, fontVariant: i, fontWeight: a, monospace: l, pointerEvents: s, shapeRendering: c, clip: u = !1 }, f) {
    return [, t] = Fo(t), [, n] = Do(n), {
        facet: "super",
        x: null,
        y: null,
        fill: t,
        fillOpacity: n,
        fontFamily: e,
        fontSize: r,
        fontStyle: o,
        fontVariant: i,
        fontWeight: a,
        monospace: l,
        pointerEvents: s,
        shapeRendering: c,
        clip: u,
        initializer: f
    };
}
function Mf1(t, n, e, r, o, i) {
    let a;
    const l = na(o).initializer, s = t(e, na({
        ...o,
        initializer: function(t, e, r, l, s, c) {
            const u = null == t && ("fx" === n || "fy" === n), { [n]: f } = l;
            if (!f) throw new Error(`missing scale: ${n}`);
            const h = f.domain();
            let { interval: d, ticks: p, tickFormat: y, tickSpacing: m = "x" === n ? 80 : 35 } = o;
            if ("string" == typeof p && If1(f) && (d = p, p = void 0), void 0 === p && (p = vi1(d, f.type) ?? function(t, n) {
                const [e, r] = T4(t.range());
                return (r - e) / n;
            }(f, m)), null == t) {
                if (bi1(p)) t = Vo(p);
                else if (xi1(p)) t = Ef(p, ...T4(h));
                else if (f.interval) {
                    let n = f.interval;
                    if (f.ticks) {
                        const [e, r] = T4(h);
                        n = lo(n, (r - e) / n[Kr1] / p) ?? n, t = Ef(n, e, r);
                    } else {
                        n = lo(n, (t = h).length / p) ?? n, n !== f.interval && (t = Ef(n, ...T4(t)));
                    }
                    if (n === f.interval) {
                        const n = Math.round(t.length / p);
                        n > 1 && (t = t.filter((t, e)=>e % n == 0));
                    }
                } else t = f.ticks ? f.ticks(p) : h;
                if (!f.ticks && t.length && t !== h) {
                    const e = new t1(h);
                    (t = t.filter((t)=>e.has(t))).length || Rl(`Warning: the ${n}-axis ticks appear to not align with the scale domain, resulting in no ticks. Try different ticks?`);
                }
                "y" === n || "x" === n ? e = [
                    oi1(t)
                ] : a[n] = {
                    scale: n,
                    value: Ao
                };
            }
            i?.call(this, f, t, p, y, a);
            const g = Object.fromEntries(Object.entries(a).map(([n, e])=>[
                    n,
                    {
                        ...e,
                        value: vo(t, e.value)
                    }
                ]));
            return u && (e = c.filterFacets(t, g)), {
                data: t,
                facets: e,
                channels: g
            };
        }
    }, l));
    return null == e ? (a = s.channels, s.channels = {}) : a = {}, void 0 !== r && Object.assign(s, r), void 0 === s.clip && (s.clip = !1), s;
}
function Af1(t, n, e, r, o) {
    return {
        value: Lf(t, n, e, r, o)
    };
}
function Lf(t, n, e, r, o) {
    return "function" != typeof r || "log" === t.type && t.tickFormat ? void 0 === r && n && Mi1(n) ? co(t.type, n, o) ?? ec : t.tickFormat ? t.tickFormat("number" == typeof e ? e : null, r) : void 0 === r ? ec : "string" == typeof r ? (Mi1(t.domain()) ? m22 : l13)(r) : To(r) : r;
}
function Ef(t, n, e) {
    return t.range(n, t.offset(t.floor(e)));
}
const zf = {
    draw (t, n) {
        t.moveTo(0, 0), t.lineTo(0, n);
    }
}, Of1 = {
    draw (t, n) {
        t.moveTo(0, 0), t.lineTo(0, -n);
    }
}, Sf1 = {
    draw (t, n) {
        t.moveTo(0, 0), t.lineTo(-n, 0);
    }
}, Nf = {
    draw (t, n) {
        t.moveTo(0, 0), t.lineTo(n, 0);
    }
};
function Cf1(t) {
    return t.bandwidth && !t.interval ? void 0 : "tabular-nums";
}
function Tf(t, n, { anchor: e, label: r = n.label, labelAnchor: o, labelArrow: i } = {}) {
    if (!(null == r || r.inferred && If1(n) && /^(date|time|year)$/i.test(r))) {
        if (r = String(r), "auto" === i && (i = (!n.bandwidth || n.interval) && !/[↑↓→←]/.test(r)), !i) return r;
        if (!0 === i) {
            const e = Jl(n);
            e && (i = /x$/.test(t) || "center" === o ? /x$/.test(t) === e < 0 ? "left" : "right" : e < 0 ? "up" : "down");
        }
        switch(i){
            case "left":
                return `← ${r}`;
            case "right":
                return `${r} →`;
            case "up":
                return "right" === e ? `${r} ↑` : `↑ ${r}`;
            case "down":
                return "right" === e ? `${r} ↓` : `↓ ${r}`;
        }
        return r;
    }
}
function Rf1(t = "auto") {
    return !Ci1(t) && ("boolean" == typeof t ? t : _o(t, "labelArrow", [
        "auto",
        "up",
        "right",
        "down",
        "left"
    ]));
}
function If1(t) {
    return Mi1(t.domain());
}
function Wf(t, n) {
    if (null == n) return n;
    const e = t(n);
    if (!e) throw new Error(`scale not found: ${n}`);
    return e;
}
function jf(t, n = {}, e) {
    let { columns: r, tickFormat: o, fontVariant: i = _c(t), swatchSize: a = 15, swatchWidth: l = a, swatchHeight: s = a, marginLeft: c = 0, className: u, style: f, width: h } = n;
    const d = Ps(n);
    u = Ac(u), o = Lf(t.scale, t.domain, void 0, o);
    const p = Vs("div", d).attr("class", `${u}-swatches ${u}-swatches-${null != r ? "columns" : "wrap"}`);
    let y;
    return null != r ? (y = `:where(.${u}-swatches-columns .${u}-swatch) {\n  display: flex;\n  align-items: center;\n  break-inside: avoid;\n  padding-bottom: 1px;\n}\n:where(.${u}-swatches-columns .${u}-swatch::before) {\n  flex-shrink: 0;\n}\n:where(.${u}-swatches-columns .${u}-swatch-label) {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}`, p.style("columns", r).selectAll().data(t.domain).enter().append("div").attr("class", `${u}-swatch`).call(e, t, l, s).call((t)=>t.append("div").attr("class", `${u}-swatch-label`).attr("title", o).text(o))) : (y = `:where(.${u}-swatches-wrap) {\n  display: flex;\n  align-items: center;\n  min-height: 33px;\n  flex-wrap: wrap;\n}\n:where(.${u}-swatches-wrap .${u}-swatch) {\n  display: inline-flex;\n  align-items: center;\n  margin-right: 1em;\n}`, p.selectAll().data(t.domain).enter().append("span").attr("class", `${u}-swatch`).call(e, t, l, s).append(function() {
        return this.ownerDocument.createTextNode(o.apply(this, arguments));
    })), p.call((t)=>t.insert("style", "*").text(`:where(.${u}-swatches) {\n  font-family: system-ui, sans-serif;\n  font-size: 10px;\n  margin-bottom: 0.5em;\n}\n:where(.${u}-swatch > svg) {\n  margin-right: 0.5em;\n  overflow: visible;\n}\n${y}`)).style("margin-left", c ? +c + "px" : null).style("width", void 0 === h ? null : +h + "px").style("font-variant", kc(i, "normal")).call(Lc, f).node();
}
const Bf1 = new Map([
    [
        "symbol",
        function(t, { fill: n = void 0 !== t.hint?.fill ? t.hint.fill : "none", fillOpacity: e = 1, stroke: r = void 0 !== t.hint?.stroke ? t.hint.stroke : Ci1(n) ? "currentColor" : "none", strokeOpacity: o = 1, strokeWidth: i = 1.5, r: a = 4.5, ...l } = {}, s) {
            const [c, u] = Fo(n), [f, h] = Fo(r), d = Wf(s, c), p = Wf(s, f), y = a * a * Math.PI;
            return e = Do(e)[1], o = Do(o)[1], i = Do(i)[1], jf(t, l, (n, r, a, l)=>n.append("svg").attr("viewBox", "-8 -8 16 16").attr("width", a).attr("height", l).attr("fill", "color" === c ? (t)=>d.scale(t) : u).attr("fill-opacity", e).attr("stroke", "color" === f ? (t)=>p.scale(t) : h).attr("stroke-opacity", o).attr("stroke-width", i).append("path").attr("d", (n)=>{
                    const e = $16();
                    return t.scale(n).draw(e, y), e;
                }));
        }
    ],
    [
        "color",
        qf
    ],
    [
        "opacity",
        function({ type: t, interpolate: n, ...e }, { legend: r = !0, color: o = k8(0, 0, 0), ...i }) {
            if (!n) throw new Error(`${t} opacity scales are not supported`);
            !0 === r && (r = "ramp");
            if ("ramp" !== `${r}`.toLowerCase()) throw new Error(`${r} opacity legends are not supported`);
            return qf({
                type: t,
                ...e,
                interpolate: _f(o)
            }, {
                legend: r,
                ...i
            });
        }
    ]
]);
function Ff(t = {}) {
    for (const [n, e] of Bf1){
        const r = t[n];
        if (Jo(r)) {
            const o = Ps(t);
            let i;
            if ("symbol" === n) {
                const { fill: n, stroke: e = void 0 === n && Jo(t.color) ? "color" : void 0 } = t;
                i = {
                    fill: n,
                    stroke: e
                };
            }
            return e(os(n, r, i), Df1(o, r, t), (n)=>Jo(t[n]) ? os(n, t[n]) : null);
        }
    }
    throw new Error("unknown legend type; no scale found");
}
function Df1({ className: t, ...n }, { label: e, ticks: r, tickFormat: o } = {}, i) {
    return function(t = {}, ...n) {
        let e = t;
        for (const r of n)for(const n in r)if (void 0 === e[n]) {
            const o = r[n];
            e === t ? e = {
                ...e,
                [n]: o
            } : e[n] = o;
        }
        return e;
    }(i, {
        className: t,
        ...n
    }, {
        label: e,
        ticks: r,
        tickFormat: o
    });
}
function qf(t, { legend: n = !0, ...e }) {
    if (!0 === n && (n = "ordinal" === t.type ? "swatches" : "ramp"), void 0 !== t.domain) switch(`${n}`.toLowerCase()){
        case "swatches":
            return function(t, { opacity: n, ...e } = {}) {
                if (!us(t) && !fs(t)) throw new Error(`swatches legend requires ordinal or threshold color scale (not ${t.type})`);
                return jf(t, e, (t, e, r, o)=>t.append("svg").attr("width", r).attr("height", o).attr("fill", e.scale).attr("fill-opacity", Do(n)[1]).append("rect").attr("width", "100%").attr("height", "100%"));
            }(t, e);
        case "ramp":
            return function(t, n) {
                let { label: e = t.label, tickSize: r = 6, width: o = 240, height: i = 44 + r, marginTop: a = 18, marginRight: l = 0, marginBottom: s = 16 + r, marginLeft: c = 0, style: u, ticks: f = (o - c - l) / 64, tickFormat: h, fontVariant: d = _c(t), round: p = !0, opacity: y, className: m } = n;
                const g = Ps(n);
                m = Ac(m), y = Do(y)[1], null === h && (h = ()=>null);
                const v = Vs("svg", g).attr("class", `${m}-ramp`).attr("font-family", "system-ui, sans-serif").attr("font-size", 10).attr("width", o).attr("height", i).attr("viewBox", `0 0 ${o} ${i}`).call((t)=>t.append("style").text(`:where(.${m}-ramp) {\n  display: block;\n  height: auto;\n  height: intrinsic;\n  max-width: 100%;\n  overflow: visible;\n}\n:where(.${m}-ramp text) {\n  white-space: pre;\n}`)).call(Lc, u);
                let x, w = (t)=>t.selectAll(".tick line").attr("y1", a + s - i);
                const b = p ? (t, n)=>t.rangeRound(n) : (t, n)=>t.range(n), { type: k, domain: $, range: M, interpolate: A, scale: L, pivot: E } = t;
                if (A) {
                    const t = void 0 === M ? A : U6(1 === A.length ? Nl(A) : A, M);
                    x = b(L.copy(), $11(X8(c, o - l), Math.min($.length + (void 0 !== E), void 0 === M ? 1 / 0 : M.length)));
                    const n = 256, e = g.document.createElement("canvas");
                    e.width = n, e.height = 1;
                    const r = e.getContext("2d");
                    for(let e = 0, o = 256 - 1; e < 256; ++e)r.fillStyle = t(e / o), r.fillRect(e, 0, 1, 1);
                    v.append("image").attr("opacity", y).attr("x", c).attr("y", a).attr("width", o - c - l).attr("height", i - a - s).attr("preserveAspectRatio", "none").attr("xlink:href", e.toDataURL());
                } else if ("threshold" === k) {
                    const t = $, n = void 0 === h ? (t)=>t : "string" == typeof h ? l13(h) : h;
                    x = b(en2().domain([
                        -1,
                        M.length - 1
                    ]), [
                        c,
                        o - l
                    ]), v.append("g").attr("fill-opacity", y).selectAll().data(M).enter().append("rect").attr("x", (t, n)=>x(n - 1)).attr("y", a).attr("width", (t, n)=>x(n) - x(n - 1)).attr("height", i - a - s).attr("fill", (t)=>t), f = Ho(t, (t, n)=>n), h = (e)=>n(t[e], e);
                } else x = b(j14().domain($), [
                    c,
                    o - l
                ]), v.append("g").attr("fill-opacity", y).selectAll().data($).enter().append("rect").attr("x", x).attr("y", a).attr("width", Math.max(0, x.bandwidth() - 1)).attr("height", i - a - s).attr("fill", L), w = ()=>{};
                return v.append("g").attr("transform", `translate(0,${i - s})`).call(s2(x).ticks(Array.isArray(f) ? null : f, "string" == typeof h ? h : void 0).tickFormat("function" == typeof h ? h : void 0).tickSize(r).tickValues(Array.isArray(f) ? f : null)).attr("font-size", null).attr("font-family", null).attr("font-variant", kc(d, "normal")).call(w).call((t)=>t.select(".domain").remove()), void 0 !== e && v.append("text").attr("x", c).attr("y", a - 6).attr("fill", "currentColor").attr("font-weight", "bold").text(e), v.node();
            }(t, e);
        default:
            throw new Error(`unknown legend type: ${n}`);
    }
}
function _f(t) {
    const { r: n, g: e, b: r } = k8(t) || k8(0, 0, 0);
    return (t)=>`rgba(${n},${e},${r},${t})`;
}
function Pf1(t = {}) {
    return Yo(t) ? t : {
        ...t,
        x: Ao
    };
}
function Vf(t = {}) {
    return Xo(t) ? t : {
        ...t,
        y: Ao
    };
}
function Hf(t, n) {
    if (1 === n.length) return {
        data: t,
        facets: n
    };
    const e = ri1(t), r = new Uint8Array(e);
    let o = 0;
    for (const t of n)for (const n of t)r[n] && ++o, r[n] = 1;
    if (0 === o) return {
        data: t,
        facets: n
    };
    const i = (t = Uo(t))[go] = new Uint32Array(e + o);
    n = n.map((t)=>Uo(t, Uint32Array));
    let a = e;
    r.fill(0);
    for (const e of n)for(let n = 0, o = e.length; n < o; ++n){
        const o = e[n];
        r[o] ? (e[n] = a, t[a] = t[o], i[a] = o, ++a) : i[o] = o, r[o] = 1;
    }
    return {
        data: t,
        facets: n
    };
}
function Uf(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = th(t));
    const { y1: e, y: r = e, x: o, ...i } = n, [a, l, s, c] = eh(r, o, "y", "x", t, i);
    return {
        ...a,
        y1: e,
        y: l,
        x1: s,
        x2: c,
        x: di1(s, c)
    };
}
function Yf1(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = th(t));
    const { y1: e, y: r = e, x: o } = n, [i, a, l] = eh(r, o, "y", "x", t, n);
    return {
        ...i,
        y1: e,
        y: a,
        x: l
    };
}
function Xf(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = th(t));
    const { y1: e, y: r = e, x: o } = n, [i, a, , l] = eh(r, o, "y", "x", t, n);
    return {
        ...i,
        y1: e,
        y: a,
        x: l
    };
}
function Gf1(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = th(t));
    const { x1: e, x: r = e, y: o, ...i } = n, [a, l, s, c] = eh(r, o, "x", "y", t, i);
    return {
        ...a,
        x1: e,
        x: l,
        y1: s,
        y2: c,
        y: di1(s, c)
    };
}
function Zf(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = th(t));
    const { x1: e, x: r = e, y: o } = n, [i, a, l] = eh(r, o, "x", "y", t, n);
    return {
        ...i,
        x1: e,
        x: a,
        y: l
    };
}
function Jf(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = th(t));
    const { x1: e, x: r = e, y: o } = n, [i, a, , l] = eh(r, o, "x", "y", t, n);
    return {
        ...i,
        x1: e,
        x: a,
        y: l
    };
}
function Kf({ x: t, x1: n, x2: e, ...r } = {}) {
    return r = Cc(r, "y"), void 0 === n && void 0 === e ? Uf({
        x: t,
        ...r
    }) : ([n, e] = ti1(t, n, e), {
        ...r,
        x1: n,
        x2: e
    });
}
function Qf({ y: t, y1: n, y2: e, ...r } = {}) {
    return r = Cc(r, "x"), void 0 === n && void 0 === e ? Gf1({
        y: t,
        ...r
    }) : ([n, e] = ti1(t, n, e), {
        ...r,
        y1: n,
        y2: e
    });
}
function th(t) {
    const { offset: n, order: e, reverse: r, ...o } = t;
    return [
        {
            offset: n,
            order: e,
            reverse: r
        },
        o
    ];
}
const nh = {
    length: !0
};
function eh(t, n = Lo, e, r, { offset: o, order: i, reverse: a }, l) {
    if (null === n) throw new Error(`stack requires ${r}`);
    const s = ei1(l), [c, u] = fi1(t), [f, h] = ui1(n), [d, p] = ui1(n);
    return f.hint = d.hint = nh, o = function(t) {
        if (null == t) return;
        if ("function" == typeof t) return t;
        switch(`${t}`.toLowerCase()){
            case "expand":
            case "normalize":
                return oh;
            case "center":
            case "silhouette":
                return ih;
            case "wiggle":
                return ah;
        }
        throw new Error(`unknown offset: ${t}`);
    }(o), i = function(t, n, e) {
        if (void 0 === t && n === ah) return ch(Rr1);
        if (null == t) return;
        if ("string" == typeof t) {
            const n = t.startsWith("-"), r = n ? Ir2 : Rr1;
            switch((n ? t.slice(1) : t).toLowerCase()){
                case "value":
                case e:
                    return function(t) {
                        return (n, e, r)=>(n, e)=>t(r[n], r[e]);
                    }(r);
                case "z":
                    return function(t) {
                        return (n, e, r, o)=>(n, e)=>t(o[n], o[e]);
                    }(r);
                case "sum":
                    return function(t) {
                        return hh(t, (t, n, e, r)=>P5(oi1(t), (t)=>jt1(t, (t)=>e[t]), (t)=>r[t]));
                    }(r);
                case "appearance":
                    return function(t) {
                        return hh(t, (t, n, e, r)=>P5(oi1(t), (t)=>n[st1(t, (t)=>e[t])], (t)=>r[t]));
                    }(r);
                case "inside-out":
                    return ch(r);
            }
            return uh($o(t));
        }
        if ("function" == typeof t) return (1 === t.length ? uh : fh)(t);
        if (po(t)) return r = t, hh(Rr1, ()=>r);
        var r;
        throw new Error(`invalid order: ${t}`);
    }(i, o, r), [
        ta(l, (r, l, c)=>{
            ({ data: r, facets: l } = Hf(r, l));
            const f = null == t ? void 0 : u(pi1(vo(r, t), c?.[e])), d = vo(r, n, Float64Array), y = vo(r, s), m = i && i(r, f, d, y), g = ri1(r), v = h(new Float64Array(g)), x = p(new Float64Array(g)), w = [];
            for (const t of l){
                const n = f ? Array.from(q7(t, (t)=>f[t]).values()) : [
                    t
                ];
                if (m) for (const t of n)t.sort(m);
                for (const t of n){
                    let n = 0, e = 0;
                    a && t.reverse();
                    for (const r of t){
                        const t = d[r];
                        t < 0 ? n = x[r] = (v[r] = n) + t : t > 0 ? e = x[r] = (v[r] = e) + t : x[r] = v[r] = e;
                    }
                }
                w.push(n);
            }
            return o && o(w, v, x, y), {
                data: r,
                facets: l
            };
        }),
        c,
        f,
        d
    ];
}
function rh(t, n) {
    let e = 0, r = 0;
    for (const o of t){
        const t = n[o];
        t < e && (e = t), t > r && (r = t);
    }
    return [
        e,
        r
    ];
}
function oh(t, n, e) {
    for (const r of t)for (const t of r){
        const [r, o] = rh(t, e);
        for (const i of t){
            const t = 1 / (o - r || 1);
            n[i] = t * (n[i] - r), e[i] = t * (e[i] - r);
        }
    }
}
function ih(t, n, e) {
    for (const r of t){
        for (const t of r){
            const [r, o] = rh(t, e);
            for (const i of t){
                const t = (o + r) / 2;
                n[i] -= t, e[i] -= t;
            }
        }
        lh(r, n, e);
    }
    sh(t, n, e);
}
function ah(t, n, e, r) {
    for (const o of t){
        const t = new e1;
        let i = 0;
        for (const a of o){
            let o = -1;
            const l = a.map((t)=>Math.abs(e[t] - n[t])), s = a.map((i)=>{
                o = r ? r[i] : ++o;
                const a = e[i] - n[i], l = t.has(o) ? a - t.get(o) : 0;
                return t.set(o, a), l;
            }), c = [
                0,
                ...x4(s)
            ];
            for (const t of a)n[t] += i, e[t] += i;
            const u = jt1(l);
            u && (i -= jt1(l, (t, n)=>(s[n] / 2 + c[n]) * t) / u);
        }
        lh(o, n, e);
    }
    sh(t, n, e);
}
function lh(t, n, e) {
    const r = ut1(t, (t)=>ut1(t, (t)=>n[t]));
    for (const o of t)for (const t of o)n[t] -= r, e[t] -= r;
}
function sh(t, n, e) {
    const r = t.length;
    if (1 === r) return;
    const o = t.map((t)=>t.flat()), i = o.map((t)=>(ut1(t, (t)=>n[t]) + ft1(t, (t)=>e[t])) / 2), a = ut1(i);
    for(let t = 0; t < r; t++){
        const r = a - i[t];
        for (const i of o[t])n[i] += r, e[i] += r;
    }
}
function ch(t) {
    return hh(t, (t, n, e, r)=>{
        const o = oi1(t), i = P5(o, (t)=>n[st1(t, (t)=>e[t])], (t)=>r[t]), a = I4(o, (t)=>jt1(t, (t)=>e[t]), (t)=>r[t]), l = [], s = [];
        let c = 0;
        for (const t of i)c < 0 ? (c += a.get(t), l.push(t)) : (c -= a.get(t), s.push(t));
        return s.reverse().concat(l);
    });
}
function uh(t) {
    return (n)=>{
        const e = vo(n, t);
        return (t, n)=>Rr1(e[t], e[n]);
    };
}
function fh(t) {
    return (n)=>po(n) ? (e, r)=>t(n[e], n[r]) : (e, r)=>t(n.get(e), n.get(r));
}
function hh(t, n) {
    return (e, r, o, i)=>{
        if (!i) throw new Error("missing channel: z");
        const a = new e1(n(e, r, o, i).map((t, n)=>[
                t,
                n
            ]));
        return (n, e)=>t(a.get(i[n]), a.get(i[e]));
    };
}
const dh = {
    ariaLabel: "rect"
};
class ph extends zc {
    constructor(t, n = {}){
        const { x1: e, y1: r, x2: o, y2: i } = n;
        super(t, {
            x1: {
                value: e,
                scale: "x",
                type: null != e && null == o ? "band" : void 0,
                optional: !0
            },
            y1: {
                value: r,
                scale: "y",
                type: null != r && null == i ? "band" : void 0,
                optional: !0
            },
            x2: {
                value: o,
                scale: "x",
                optional: !0
            },
            y2: {
                value: i,
                scale: "y",
                optional: !0
            }
        }, n, dh), yh(this, n), mh(this, n);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n;
        let { x1: l, y1: s, x2: c, y2: u } = e;
        const { marginTop: f, marginRight: h, marginBottom: d, marginLeft: p, width: y, height: m } = r, { projection: g } = o, { insetTop: v, insetRight: x, insetBottom: w, insetLeft: b } = this, { rx: k, ry: $, rx1y1: M, rx1y2: A, rx2y1: L, rx2y2: E } = this;
        (l || c) && !g && hs(i) && (l = c = null), (s || u) && !g && hs(a) && (s = u = null);
        const z = i?.bandwidth ? i.bandwidth() : 0, O = a?.bandwidth ? a.bandwidth() : 0;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {}, 0, 0).call((n)=>n.selectAll().data(t).enter().call(M || A || L || E ? (t)=>t.append("path").call(vc, this).call(gh, l && c ? (t)=>l[t] + (c[t] < l[t] ? -x : b) : l ? (t)=>l[t] + b : p + b, s && u ? (t)=>s[t] + (u[t] < s[t] ? -w : v) : s ? (t)=>s[t] + v : f + v, l && c ? (t)=>c[t] - (c[t] < l[t] ? -b : x) : l ? (t)=>l[t] + z - x : y - h - x, s && u ? (t)=>u[t] - (u[t] < s[t] ? -v : w) : s ? (t)=>s[t] + O - w : m - d - w, this).call(uc, this, e) : (t)=>t.append("rect").call(vc, this).attr("x", l ? c ? (t)=>Math.min(l[t], c[t]) + b : (t)=>l[t] + b : p + b).attr("y", s ? u ? (t)=>Math.min(s[t], u[t]) + v : (t)=>s[t] + v : f + v).attr("width", l ? c ? (t)=>Math.max(0, Math.abs(c[t] - l[t]) + z - b - x) : z - b - x : y - h - p - x - b).attr("height", s ? u ? (t)=>Math.max(0, Math.abs(s[t] - u[t]) + O - v - w) : O - v - w : m - f - d - v - w).call(wc, "rx", k).call(wc, "ry", $).call(uc, this, e))).node();
    }
}
function yh(t, { inset: n = 0, insetTop: e = n, insetRight: r = n, insetBottom: o = n, insetLeft: i = n } = {}) {
    t.insetTop = Oo(e), t.insetRight = Oo(r), t.insetBottom = Oo(o), t.insetLeft = Oo(i);
}
function mh(t, { r: n, rx: e, ry: r, rx1: o = n, ry1: i = n, rx2: a = n, ry2: l = n, rx1y1: s = void 0 !== o ? +o : void 0 !== i ? +i : 0, rx1y2: c = void 0 !== o ? +o : void 0 !== l ? +l : 0, rx2y1: u = void 0 !== a ? +a : void 0 !== i ? +i : 0, rx2y2: f = void 0 !== a ? +a : void 0 !== l ? +l : 0 } = {}) {
    s || c || u || f ? (t.rx1y1 = s, t.rx1y2 = c, t.rx2y1 = u, t.rx2y2 = f) : (t.rx = kc(e, "auto"), t.ry = kc(r, "auto"));
}
function gh(t, n, e, r, o, i) {
    const { rx1y1: a, rx1y2: l, rx2y1: s, rx2y2: c } = i;
    "function" != typeof n && (n = To(n)), "function" != typeof e && (e = To(e)), "function" != typeof r && (r = To(r)), "function" != typeof o && (o = To(o));
    const u = Math.max(Math.abs(a + s), Math.abs(l + c)), f = Math.max(Math.abs(a + l), Math.abs(s + c));
    t.attr("d", (t)=>{
        const i = n(t), h = e(t), d = r(t), p = o(t), y = i > d, m = h > p, g = y ? d : i, v = y ? i : d, x = m ? p : h, w = m ? h : p, b = Math.min(1, (v - g) / u, (w - x) / f), k = b * (y ? m ? c : s : m ? l : a), $ = b * (y ? m ? l : a : m ? c : s), M = b * (y ? m ? a : l : m ? s : c), A = b * (y ? m ? s : c : m ? a : l);
        return `M${g},${x + xh(k, A)}A${k},${k} 0 0 ${k < 0 ? 0 : 1} ${g + vh(k, A)},${x}H${v - vh($, M)}A${$},${$} 0 0 ${$ < 0 ? 0 : 1} ${v},${x + xh($, M)}V${w - xh(M, $)}A${M},${M} 0 0 ${M < 0 ? 0 : 1} ${v - vh(M, $)},${w}H${g + vh(A, k)}A${A},${A} 0 0 ${A < 0 ? 0 : 1} ${g},${w - xh(A, k)}Z`;
    });
}
function vh(t, n) {
    return n < 0 ? t : Math.abs(t);
}
function xh(t, n) {
    return n < 0 ? Math.abs(t) : t;
}
function wh(t, n) {
    return new ph(t, cu(uu(n)));
}
function bh(t, n = {}) {
    return Go(n) || (n = {
        ...n,
        y: Mo,
        x2: Ao,
        interval: 1
    }), new ph(t, Kf(uu(Pf1(n))));
}
function kh(t, n = {}) {
    return Go(n) || (n = {
        ...n,
        x: Mo,
        y2: Ao,
        interval: 1
    }), new ph(t, Qf(cu(Vf(n))));
}
const $h = {
    ariaLabel: "frame",
    fill: "none",
    stroke: "currentColor",
    clip: !1
}, Mh = {
    ariaLabel: "frame",
    fill: null,
    stroke: "currentColor",
    strokeLinecap: "square",
    clip: !1
};
class Ah extends zc {
    constructor(t = {}){
        const { anchor: n = null } = t;
        super(ko, void 0, t, null == n ? $h : Mh), this.anchor = qo(n, "anchor", [
            "top",
            "right",
            "bottom",
            "left"
        ]), yh(this, t), n || mh(this, t);
    }
    render(t, n, e, r, o) {
        const { marginTop: i, marginRight: a, marginBottom: l, marginLeft: s, width: c, height: u } = r, { anchor: f, insetTop: h, insetRight: d, insetBottom: p, insetLeft: y } = this, { rx: m, ry: g, rx1y1: v, rx1y2: x, rx2y1: w, rx2y2: b } = this, k = s + y, $ = c - a - d, M = i + h, A = u - l - p;
        return Vs(f ? "svg:line" : v || x || w || b ? "svg:path" : "svg:rect", o).datum(0).call(gc, this, r, o).call(vc, this).call(uc, this, e).call(bc, this, {}).call("left" === f ? (t)=>t.attr("x1", k).attr("x2", k).attr("y1", M).attr("y2", A) : "right" === f ? (t)=>t.attr("x1", $).attr("x2", $).attr("y1", M).attr("y2", A) : "top" === f ? (t)=>t.attr("x1", k).attr("x2", $).attr("y1", M).attr("y2", M) : "bottom" === f ? (t)=>t.attr("x1", k).attr("x2", $).attr("y1", A).attr("y2", A) : v || x || w || b ? (t)=>t.call(gh, k, M, $, A, this) : (t)=>t.attr("x", k).attr("y", M).attr("width", $ - k).attr("height", A - M).attr("rx", m).attr("ry", g)).node();
    }
}
function Lh(t) {
    return new Ah(t);
}
const Eh = {
    ariaLabel: "tip",
    fill: "var(--plot-background)",
    stroke: "currentColor"
}, zh = new Set([
    "geometry",
    "href",
    "src",
    "ariaLabel",
    "scales"
]);
class Oh extends zc {
    constructor(t, n = {}){
        n.tip && (n = {
            ...n,
            tip: !1
        }), void 0 === n.title && bi1(t) && ki1(t) && (n = {
            ...n,
            title: Ao
        });
        const { x: e, y: r, x1: o, x2: i, y1: a, y2: l, anchor: s, preferredAnchor: c = "bottom", monospace: u, fontFamily: f = u ? "ui-monospace, monospace" : void 0, fontSize: h, fontStyle: d, fontVariant: p, fontWeight: y, lineHeight: m = 1, lineWidth: g = 20, frameAnchor: v, format: x, textAnchor: w = "start", textOverflow: b, textPadding: k = 8, title: $, pointerSize: M = 12, pathFilter: A = "drop-shadow(0 3px 4px rgba(0,0,0,0.2))" } = n;
        super(t, {
            x: {
                value: null != o && null != i ? null : e,
                scale: "x",
                optional: !0
            },
            y: {
                value: null != a && null != l ? null : r,
                scale: "y",
                optional: !0
            },
            x1: {
                value: o,
                scale: "x",
                optional: null == i
            },
            y1: {
                value: a,
                scale: "y",
                optional: null == l
            },
            x2: {
                value: i,
                scale: "x",
                optional: null == o
            },
            y2: {
                value: l,
                scale: "y",
                optional: null == a
            },
            title: {
                value: $,
                optional: !0
            }
        }, n, Eh), this.anchor = Ri1(s, "anchor"), this.preferredAnchor = Ri1(c, "preferredAnchor"), this.frameAnchor = Ii1(v), this.textAnchor = kc(w, "middle"), this.textPadding = +k, this.pointerSize = +M, this.pathFilter = zo(A), this.lineHeight = +m, this.lineWidth = +g, this.textOverflow = Mu(b), this.monospace = !!u, this.fontFamily = zo(f), this.fontSize = Oo(h), this.fontStyle = zo(d), this.fontVariant = zo(p), this.fontWeight = zo(y);
        for(const t in Eh)t in this.channels && (this[t] = Eh[t]);
        this.splitLines = Iu(this), this.clipLine = Wu(this), this.format = "string" == typeof x || "function" == typeof x ? {
            title: x
        } : {
            ...x
        };
    }
    render(t, n, e, r, o) {
        const i = this, { x: a, y: l, fx: s, fy: c } = n, { ownerSVGElement: u, document: f } = o, { anchor: h, monospace: d, lineHeight: p, lineWidth: y } = this, { textPadding: m, pointerSize: g, pathFilter: v } = this, { marginTop: x, marginLeft: w } = r, { x1: b, y1: k, x2: $, y2: M, x: A = b ?? $, y: L = k ?? M } = e, E = s ? s(t.fx) - w : 0, z = c ? c(t.fy) - x : 0, [O, S] = Ec(this, r), N = Dc(e, O), C = qc(e, S), T = d ? Ru : Tu, R = T(ju);
        let I, W;
        "title" in e ? (I = Nh.call(this, {
            title: e.channels.title
        }, n), W = Th) : (I = Nh.call(this, e.channels, n), W = Rh);
        const j = Vs("svg:g", o).call(gc, this, r, o).call(Ou, this).call(bc, this, {
            x: A && a,
            y: L && l
        }).call((r)=>r.selectAll().data(t).enter().append("g").attr("transform", (t)=>`translate(${Math.round(N(t))},${Math.round(C(t))})`).call(vc, this).call((t)=>t.append("path").attr("filter", v)).call((r)=>r.append("text").each(function(r) {
                    const o = ht2(this);
                    this.setAttribute("fill", "currentColor"), this.setAttribute("fill-opacity", 1), this.setAttribute("stroke", "none");
                    const a = W.call(i, r, t, I, n, e);
                    if ("string" == typeof a) for (const t of i.splitLines(a))B(o, {
                        value: i.clipLine(t)
                    });
                    else {
                        const t = new Set;
                        for (const n of a){
                            const { label: e = "" } = n;
                            e && t.has(e) || (t.add(e), B(o, n));
                        }
                    }
                })));
        function B(t, { label: n, value: e, color: r, opacity: o }) {
            n ??= "", e ??= "";
            const i = null != r || null != o;
            let a, l = 100 * y;
            const [s] = Bu(n, l, T, R);
            if (s >= 0) n = n.slice(0, s).trimEnd() + ju, a = e.trim(), e = "";
            else {
                (n || !e && !i) && (e = " " + e);
                const [t] = Bu(e, l - T(n), T, R);
                t >= 0 && (a = e.trim(), e = e.slice(0, t).trimEnd() + ju);
            }
            const c = t.append("tspan").attr("x", 0).attr("dy", `${p}em`).text("​");
            n && c.append("tspan").attr("font-weight", "bold").text(n), e && c.append(()=>f.createTextNode(e)), i && c.append("tspan").text(" ■").attr("fill", r).attr("fill-opacity", o).style("user-select", "none"), a && c.append("title").text(a);
        }
        function F() {
            const { width: t, height: n } = r.facet ?? r;
            j.selectChildren().each(function(e) {
                let { x: r, width: o, height: a } = this.getBBox();
                o = Math.round(o), a = Math.round(a);
                let l = h;
                if (void 0 === l) {
                    const r = N(e) + E, s = C(e) + z, c = r + o + g + 2 * m < t, u = r - o - g - 2 * m > 0, f = s + a + g + 2 * m < n, h = s - a - g - 2 * m > 0;
                    l = c && u ? f && h ? i.preferredAnchor : h ? "bottom" : "top" : f && h ? c ? "left" : "right" : (c || u) && (f || h) ? `${h ? "bottom" : "top"}-${c ? "left" : "right"}` : i.preferredAnchor;
                }
                const s = this.firstChild, c = this.lastChild;
                if (s.setAttribute("d", function(t, n, e, r, o) {
                    const i = r + 2 * e, a = o + 2 * e;
                    switch(t){
                        case "middle":
                            return `M${-i / 2},${-a / 2}h${i}v${a}h${-i}z`;
                        case "top-left":
                            return `M0,0l${n},${n}h${i - n}v${a}h${-i}z`;
                        case "top":
                            return `M0,0l${n / 2},${n / 2}h${(i - n) / 2}v${a}h${-i}v${-a}h${(i - n) / 2}z`;
                        case "top-right":
                            return `M0,0l${-n},${n}h${n - i}v${a}h${i}z`;
                        case "right":
                            return `M0,0l${-n / 2},${-n / 2}v${n / 2 - a / 2}h${-i}v${a}h${i}v${n / 2 - a / 2}z`;
                        case "bottom-left":
                            return `M0,0l${n},${-n}h${i - n}v${-a}h${-i}z`;
                        case "bottom":
                            return `M0,0l${n / 2},${-n / 2}h${(i - n) / 2}v${-a}h${-i}v${a}h${(i - n) / 2}z`;
                        case "bottom-right":
                            return `M0,0l${-n},${-n}h${n - i}v${-a}h${i}z`;
                        case "left":
                            return `M0,0l${n / 2},${-n / 2}v${n / 2 - a / 2}h${i}v${a}h${-i}v${n / 2 - a / 2}z`;
                    }
                }(l, g, m, o, a)), r) for (const t of c.childNodes)t.setAttribute("x", -r);
                c.setAttribute("y", +(function(t, n, e) {
                    return /^top(?:-|$)/.test(t) ? .94 - e : -.29 - n * e;
                })(l, c.childNodes.length, p).toFixed(6) + "em"), c.setAttribute("transform", `translate(${function(t, n, e, r, o) {
                    switch(t){
                        case "middle":
                            return [
                                -r / 2,
                                o / 2
                            ];
                        case "top-left":
                            return [
                                e,
                                n + e
                            ];
                        case "top":
                            return [
                                -r / 2,
                                n / 2 + e
                            ];
                        case "top-right":
                            return [
                                -r - e,
                                n + e
                            ];
                        case "right":
                            return [
                                -n / 2 - r - e,
                                o / 2
                            ];
                        case "bottom-left":
                            return [
                                e,
                                -n - e
                            ];
                        case "bottom":
                            return [
                                -r / 2,
                                -n / 2 - e
                            ];
                        case "bottom-right":
                            return [
                                -r - e,
                                -n - e
                            ];
                        case "left":
                            return [
                                e + n / 2,
                                o / 2
                            ];
                    }
                }(l, g, m, o, a)})`);
            }), j.attr("visibility", null);
        }
        return t.length && (j.attr("visibility", "hidden"), u.isConnected ? Promise.resolve().then(F) : "undefined" != typeof requestAnimationFrame && requestAnimationFrame(F)), j.node();
    }
}
function Sh(t, { x: n, y: e, ...r } = {}) {
    return void 0 === r.frameAnchor && ([n, e] = ni1(n, e)), new Oh(t, {
        ...r,
        x: n,
        y: e
    });
}
function Nh(t, n) {
    const e = {};
    let r = this.format;
    r = Ch(r, t, "x"), r = Ch(r, t, "y"), this.format = r;
    for(const n in r){
        const o = r[n];
        if (null !== o && !1 !== o) if ("fx" === n || "fy" === n) e[n] = !0;
        else {
            const r = ol(t, n);
            r && (e[n] = r);
        }
    }
    for(const n in t){
        if (n in e || n in r || zh.has(n)) continue;
        if (("x" === n || "y" === n) && t.geometry) continue;
        const o = ol(t, n);
        if (o) {
            if (null == o.scale && "color" === o.defaultScale) continue;
            e[n] = o;
        }
    }
    this.facet && (n.fx && !("fx" in r) && (e.fx = !0), n.fy && !("fy" in r) && (e.fy = !0));
    for(const t in e){
        const r = this.format[t];
        if ("string" == typeof r) {
            const o = e[t]?.value ?? n[t]?.domain() ?? [];
            this.format[t] = (Mi1(o) ? m22 : l13)(r);
        } else if (void 0 === r || !0 === r) {
            const e = n[t];
            this.format[t] = e?.bandwidth ? Lf(e, e.domain()) : ec;
        }
    }
    return e;
}
function Ch(t, n, e) {
    if (!(e in t)) return t;
    const r = `${e}1`, o = `${e}2`;
    if (!(!(r in t) && r in n || !(o in t) && o in n)) return t;
    const i = Object.entries(t), a = t[e];
    return i.splice(i.findIndex(([t])=>t === e) + 1, 0, [
        r,
        a
    ], [
        o,
        a
    ]), Object.fromEntries(i);
}
function Th(t, n, { title: e }) {
    return this.format.title(e.value[t], t);
}
function* Rh(t, n, e, r, o) {
    for(const i in e){
        if ("fx" === i || "fy" === i) {
            yield {
                label: jh(r, e, i),
                value: this.format[i](n[i], t)
            };
            continue;
        }
        if ("x1" === i && "x2" in e) continue;
        if ("y1" === i && "y2" in e) continue;
        const a = e[i];
        if ("x2" === i && "x1" in e) yield {
            label: Wh(r, e, "x"),
            value: Ih(this.format.x2, e.x1, a, t)
        };
        else if ("y2" === i && "y1" in e) yield {
            label: Wh(r, e, "y"),
            value: Ih(this.format.y2, e.y1, a, t)
        };
        else {
            const n = a.value[t], l = a.scale;
            if (!Tr2(n) && null == l) continue;
            yield {
                label: jh(r, e, i),
                value: this.format[i](n, t),
                color: "color" === l ? o[i][t] : null,
                opacity: "opacity" === l ? o[i][t] : null
            };
        }
    }
}
function Ih(t, n, e, r) {
    return e.hint?.length ? `${t(e.value[r] - n.value[r], r)}` : `${t(n.value[r], r)}–${t(e.value[r], r)}`;
}
function Wh(t, n, e) {
    const r = jh(t, n, `${e}1`, e), o = jh(t, n, `${e}2`, e);
    return r === o ? r : `${r}–${o}`;
}
function jh(t, n, e, r = e) {
    const o = n[e], i = t[o?.scale ?? e];
    return String(i?.label ?? o?.label ?? r);
}
function Bh(t = {}) {
    const { facet: n, style: e, title: r, subtitle: o, caption: i, ariaLabel: a, ariaDescription: l } = t, s = Ac(t.className), c = void 0 === t.marks ? [] : Dh(t.marks);
    c.push(...function(t) {
        const n = [];
        for (const e of t){
            let t = e.tip;
            if (t) {
                !0 === t ? t = {} : "string" == typeof t && (t = {
                    pointer: t
                });
                let { pointer: r, preferredAnchor: o } = t;
                r = /^x$/i.test(r) ? Bc : /^y$/i.test(r) ? Fc : jc, t = r(Gh(e, t)), t.title = null, void 0 === o && (t.preferredAnchor = r === Fc ? "left" : "bottom");
                const i = Sh(e.data, t);
                i.facet = e.facet, i.facetAnchor = e.facetAnchor, n.push(i);
            }
        }
        return n;
    }(c));
    const u = function(t, n) {
        if (null == t) return;
        const { x: e, y: r } = t;
        if (null == e && null == r) return;
        const o = Po(t.data);
        if (null == o) throw new Error("missing facet data");
        const i = {};
        null != e && (i.fx = Ya(o, {
            value: e,
            scale: "fx"
        }));
        null != r && (i.fy = Ya(o, {
            value: r,
            scale: "fy"
        }));
        Ph(i, n);
        const a = gs(o, i);
        return {
            channels: i,
            groups: a,
            data: t.data
        };
    }(n, t), f = new Map;
    for (const n of c){
        const e = Xh(n, u, t);
        e && f.set(n, e);
    }
    const h = new Map;
    u && Uh(h, [
        u
    ], t), Uh(h, f, t);
    const d = Dh(function(t, n, e) {
        let { projection: r, x: o = {}, y: i = {}, fx: a = {}, fy: l = {}, axis: s, grid: c, facet: u = {}, facet: { axis: f = s, grid: h } = u, x: { axis: d = s, grid: p = null === d ? null : c } = o, y: { axis: y = s, grid: m = null === y ? null : c } = i, fx: { axis: g = f, grid: v = null === g ? null : h } = a, fy: { axis: x = f, grid: w = null === x ? null : h } = l } = e;
        (r || !Jo(o) && !td("x", t)) && (d = p = null);
        (r || !Jo(i) && !td("y", t)) && (y = m = null);
        n.has("fx") || (g = v = null);
        n.has("fy") || (x = w = null);
        void 0 === d && (d = !Qh(t, "x"));
        void 0 === y && (y = !Qh(t, "y"));
        void 0 === g && (g = !Qh(t, "fx"));
        void 0 === x && (x = !Qh(t, "fy"));
        !0 === d && (d = "bottom");
        !0 === y && (y = "left");
        !0 === g && (g = "top" === d || null === d ? "bottom" : "top");
        !0 === x && (x = "right" === y || null === y ? "left" : "right");
        const b = [];
        return Jh(b, w, gf1, l), Zh(b, x, ff1, "right", "left", u, l), Jh(b, v, xf1, a), Zh(b, g, df1, "top", "bottom", u, a), Jh(b, m, mf1, i), Zh(b, y, uf1, "left", "right", e, i), Jh(b, p, vf1, o), Zh(b, d, hf1, "bottom", "top", e, o), b;
    }(c, h, t));
    for (const n of d){
        const e = Xh(n, u, t);
        e && f.set(n, e);
    }
    c.unshift(...d);
    let p = function(t, n) {
        const { fx: e, fy: r } = Xl(t, n), o = e?.scale.domain(), i = r?.scale.domain();
        return o && i ? b6(o, i).map(([t, n], e)=>({
                x: t,
                y: n,
                i: e
            })) : o ? o.map((t, n)=>({
                x: t,
                i: n
            })) : i ? i.map((t, n)=>({
                y: t,
                i: n
            })) : void 0;
    }(h, t);
    if (void 0 !== p) {
        const t = u ? Os(p, u) : void 0;
        for (const n of c){
            if (null === n.facet || "super" === n.facet) continue;
            const e = f.get(n);
            void 0 !== e && (e.facetsIndex = null != n.fx || null != n.fy ? Os(p, e) : t);
        }
        const n = new Set;
        for (const { facetsIndex: t } of f.values())t?.forEach((t, e)=>{
            t?.length > 0 && n.add(e);
        });
        p.forEach(0 < n.size && n.size < p.length ? (t, e)=>t.empty = !n.has(e) : (t)=>t.empty = !1);
        for (const t of c)if ("exclude" === t.facet) {
            const n = f.get(t);
            void 0 !== n && (n.facetsIndex = vs(n.facetsIndex));
        }
    }
    for (const n of Yi1.keys())Jo(t[n]) && "fx" !== n && "fy" !== n && h.set(n, []);
    const y = new Map;
    for (const n of c){
        if (y.has(n)) throw new Error("duplicate mark; each mark must be unique");
        const { facetsIndex: e, channels: r } = f.get(n) ?? {}, { data: o, facets: i, channels: a } = n.initialize(e, r, t);
        Ph(a, t), y.set(n, {
            data: o,
            facets: i,
            channels: a
        });
    }
    const m = Xl(Uh(h, y, t), t), g = function(t, n, e = {}) {
        let r = .5 - rc, o = .5 + rc, i = .5 + rc, a = .5 - rc;
        for (const { marginTop: t, marginRight: e, marginBottom: l, marginLeft: s } of n)t > r && (r = t), e > o && (o = e), l > i && (i = l), s > a && (a = s);
        let { margin: l, marginTop: s = void 0 !== l ? l : r, marginRight: c = void 0 !== l ? l : o, marginBottom: u = void 0 !== l ? l : i, marginLeft: f = void 0 !== l ? l : a } = e;
        s = +s, c = +c, u = +u, f = +f;
        let { width: h = 640, height: d = Tc(t, e, {
            width: h,
            marginTopDefault: r,
            marginRightDefault: o,
            marginBottomDefault: i,
            marginLeftDefault: a
        }) + Math.max(0, s - r + u - i) } = e;
        h = +h, d = +d;
        const p = {
            width: h,
            height: d,
            marginTop: s,
            marginRight: c,
            marginBottom: u,
            marginLeft: f
        };
        if (t.fx || t.fy) {
            let { margin: t, marginTop: n = void 0 !== t ? t : s, marginRight: r = void 0 !== t ? t : c, marginBottom: o = void 0 !== t ? t : u, marginLeft: i = void 0 !== t ? t : f } = e.facet ?? {};
            n = +n, r = +r, o = +o, i = +i, p.facet = {
                marginTop: n,
                marginRight: r,
                marginBottom: o,
                marginLeft: i
            };
        }
        return p;
    }(m, c, t);
    !function(t, n) {
        const { x: e, y: r, fx: o, fy: i } = t, a = o || i ? Kl(n) : n;
        o && ts(o, a), i && ns(i, a);
        const l = o || i ? Ql(t, n) : n;
        e && ts(e, l), r && ns(r, l);
    }(m, g);
    const v = Gl(m), { fx: x, fy: w } = v, b = x || w ? Ql(m, g) : g, k = x || w ? function({ fx: t, fy: n }, e) {
        const { marginTop: r, marginRight: o, marginBottom: i, marginLeft: a, width: l, height: s } = Kl(e), c = t && nd(t), u = n && nd(n);
        return {
            marginTop: n ? u[0] : r,
            marginRight: t ? l - c[1] : o,
            marginBottom: n ? s - u[1] : i,
            marginLeft: t ? c[0] : a,
            inset: {
                marginTop: e.marginTop,
                marginRight: e.marginRight,
                marginBottom: e.marginBottom,
                marginLeft: e.marginLeft
            },
            width: l,
            height: s
        };
    }(v, g) : g, $ = Ps(t), M = $.document, A = o5("svg").call(M.documentElement);
    let L = A;
    $.ownerSVGElement = A, $.className = s, $.projection = Ts(t, b), $.filterFacets = (t, n)=>Os(p, {
            channels: n,
            groups: gs(t, n)
        }), $.getMarkState = (t)=>{
        const n = y.get(t), e = f.get(t);
        return {
            ...n,
            channels: {
                ...n.channels,
                ...e?.channels
            }
        };
    }, $.dispatchValue = (t)=>{
        L.value !== t && (L.value = t, L.dispatchEvent(new Event("input", {
            bubbles: !0
        })));
    };
    const E = new Set;
    for (const [n, e] of y)if (null != n.initializer) {
        const r = "super" === n.facet ? k : b, o = n.initializer(e.data, e.facets, e.channels, v, r, $);
        if (void 0 !== o.data && (e.data = o.data), void 0 !== o.facets && (e.facets = o.facets), void 0 !== o.channels) {
            const { fx: r, fy: i, ...a } = o.channels;
            Hh(a), Object.assign(e.channels, a);
            for (const n of Object.values(a)){
                const { scale: e } = n;
                null != e && (z = Yi1.get(e)) !== Di1 && z !== Ui1 && (Vh(n, t), E.add(e));
            }
            null == r && null == i || f.set(n, !0);
        }
    }
    var z;
    if (E.size) {
        const n = new Map;
        Uh(n, y, t, (t)=>E.has(t)), Uh(h, y, t, (t)=>E.has(t));
        const e = function(t, n) {
            for(const e in t){
                const r = t[e], o = n[e];
                void 0 === r.label && o && (r.label = o.label);
            }
            return t;
        }(Xl(n, t), m), { scales: r, ...o } = Gl(e);
        Object.assign(m, e), Object.assign(v, o), Object.assign(v.scales, r);
    }
    let O, S;
    void 0 !== p && (O = {
        x: x?.domain(),
        y: w?.domain()
    }, p = function(t, { x: n, y: e }) {
        return n &&= bs(n), e &&= bs(e), t.filter(n && e ? (t)=>n.has(t.x) && e.has(t.y) : n ? (t)=>n.has(t.x) : (t)=>e.has(t.y)).sort(n && e ? (t, r)=>n.get(t.x) - n.get(r.x) || e.get(t.y) - e.get(r.y) : n ? (t, e)=>n.get(t.x) - n.get(e.x) : (t, n)=>e.get(t.y) - e.get(n.y));
    }(p, O), S = function(t, n, { marginTop: e, marginLeft: r }) {
        return t && n ? ({ x: o, y: i })=>`translate(${t(o) - r},${n(i) - e})` : t ? ({ x: n })=>`translate(${t(n) - r},0)` : ({ y: t })=>`translate(0,${n(t) - e})`;
    }(x, w, g));
    for (const [t, n] of y)n.values = t.scale(n.channels, v, $);
    const { width: N, height: C } = g;
    ht2(A).attr("class", s).attr("fill", "currentColor").attr("font-family", "system-ui, sans-serif").attr("font-size", 10).attr("text-anchor", "middle").attr("width", N).attr("height", C).attr("viewBox", `0 0 ${N} ${C}`).attr("aria-label", a).attr("aria-description", l).call((t)=>t.append("style").text(`:where(.${s}) {\n  --plot-background: white;\n  display: block;\n  height: auto;\n  height: intrinsic;\n  max-width: 100%;\n}\n:where(.${s} text),\n:where(.${s} tspan) {\n  white-space: pre;\n}`)).call(Lc, e);
    for (const t of c){
        const { channels: n, values: e, facets: r } = y.get(t);
        if (void 0 === p || "super" === t.facet) {
            let o = null;
            if (r && (o = r[0], o = t.filter(o, n, e), 0 === o.length)) continue;
            const i = t.render(o, v, e, k, $);
            if (null == i) continue;
            A.appendChild(i);
        } else {
            let o;
            for (const i of p){
                if (!(t.facetAnchor?.(p, O, i) ?? !i.empty)) continue;
                let a = null;
                if (r) {
                    const o = f.has(t);
                    if (a = r[o ? i.i : 0], a = t.filter(a, n, e), 0 === a.length) continue;
                    o || a !== r[0] || (a = li1(a)), a.fx = i.x, a.fy = i.y, a.fi = i.i;
                }
                const l = t.render(a, v, e, b, $);
                if (null != l) {
                    (o ??= ht2(A).append("g")).append(()=>l).datum(i);
                    for (const t of [
                        "aria-label",
                        "aria-description",
                        "aria-hidden",
                        "transform"
                    ])l.hasAttribute(t) && (o.attr(t, l.getAttribute(t)), l.removeAttribute(t));
                }
            }
            o?.selectChildren().attr("transform", S);
        }
    }
    const T = function(t, n, e) {
        const r = [];
        for (const [o, i] of Bf1){
            const a = e[o];
            if (a?.legend && o in t) {
                const e = i(t[o], Df1(n, t[o], a), (n)=>t[n]);
                null != e && r.push(e);
            }
        }
        return r;
    }(m, $, t), { figure: R = null != r || null != o || null != i || T.length > 0 } = t;
    R && (L = M.createElement("figure"), L.className = `${s}-figure`, L.style.maxWidth = "initial", null != r && L.append(Fh(M, r, "h2")), null != o && L.append(Fh(M, o, "h3")), L.append(...T, A), null != i && L.append(function(t, n) {
        const e = t.createElement("figcaption");
        return e.append(n), e;
    }(M, i)), "value" in A && (L.value = A.value, delete A.value)), L.scale = function(t) {
        return (n)=>{
            if (!Yi1.has(n = `${n}`)) throw new Error(`unknown scale: ${n}`);
            return t[n];
        };
    }(v.scales), L.legend = function(t, n, e = {}) {
        return (r, o)=>{
            if (!Bf1.has(r)) throw new Error(`unknown legend type: ${r}`);
            if (r in t) return Bf1.get(r)(t[r], Df1(n, e[r], o), (n)=>t[n]);
        };
    }(m, $, t);
    const I = function() {
        const t = Tl;
        return Tl = 0, Cl = void 0, t;
    }();
    return I > 0 && ht2(A).append("text").attr("x", N).attr("y", 20).attr("dy", "-1em").attr("text-anchor", "end").attr("font-family", "initial").text("⚠️").append("title").text(`${I.toLocaleString("en-US")} warning${1 === I ? "" : "s"}. Please check the console.`), L;
}
function Fh(t, n, e) {
    if (n.ownerDocument) return n;
    const r = t.createElement(e);
    return r.append(n), r;
}
function Dh(t) {
    return t.flat(1 / 0).filter((t)=>null != t).map(qh);
}
function qh(t) {
    return "function" == typeof t.render ? t : new _h(t);
}
class _h extends zc {
    constructor(t){
        if ("function" != typeof t) throw new TypeError("invalid mark; missing render function");
        super(), this.render = t;
    }
    render() {}
}
function Ph(t, n) {
    for(const e in t)Vh(t[e], n);
    return t;
}
function Vh(t, n) {
    const { scale: e, transform: r = !0 } = t;
    if (null == e || !r) return;
    const { type: o, percent: i, interval: a, transform: l = i ? (t)=>null == t ? NaN : 100 * t : yi1(a, o) } = n[e] ?? {};
    null != l && (t.value = Ho(t.value, l), t.transform = !1);
}
function Hh(t) {
    for(const n in t)Za(n, t[n]);
}
function Uh(t, n, e, r = Eo) {
    for (const { channels: o } of n.values())for(const n in o){
        const i = o[n], { scale: a } = i;
        if (null != a && r(a)) if ("projection" === a) {
            if (!Ds(e)) {
                const n = void 0 === e.x?.domain, r = void 0 === e.y?.domain;
                if (n || r) {
                    const [e, o] = _s(i);
                    n && Yh(t, "x", e), r && Yh(t, "y", o);
                }
            }
        } else Yh(t, a, i);
    }
    return t;
}
function Yh(t, n, e) {
    const r = t.get(n);
    void 0 !== r ? r.push(e) : t.set(n, [
        e
    ]);
}
function Xh(t, n, e) {
    if (null === t.facet || "super" === t.facet) return;
    const { fx: r, fy: o } = t;
    if (null != r || null != o) {
        const n = Po(t.data ?? r ?? o);
        if (void 0 === n) throw new Error(`missing facet data in ${t.ariaLabel}`);
        if (null === n) return;
        const i = {};
        return null != r && (i.fx = Ya(n, {
            value: r,
            scale: "fx"
        })), null != o && (i.fy = Ya(n, {
            value: o,
            scale: "fy"
        })), Ph(i, e), {
            channels: i,
            groups: gs(n, i)
        };
    }
    if (void 0 === n) return;
    const { channels: i, groups: a, data: l } = n;
    if ("auto" !== t.facet || t.data === l) return {
        channels: i,
        groups: a
    };
    l.length > 0 && (a.size > 1 || 1 === a.size && i.fx && i.fy && [
        ...a
    ][0][1].size > 1) && ri1(Po(t.data)) === ri1(l) && Rl(`Warning: the ${t.ariaLabel} mark appears to use faceted data, but isn’t faceted. The mark data has the same length as the facet data and the mark facet option is "auto", but the mark data and facet data are distinct. If this mark should be faceted, set the mark facet option to true; otherwise, suppress this warning by setting the mark facet option to false.`);
}
function Gh(t, n = {}) {
    return na({
        ...n,
        x: null,
        y: null
    }, (n, e, r, o, i, a)=>a.getMarkState(t));
}
function Zh(t, n, e, r, o, i, a) {
    if (!n) return;
    const l = /^\s*both\s*$/i.test(n);
    a = function(t, n, { line: e = n.line, ticks: r, tickSize: o, tickSpacing: i, tickPadding: a, tickFormat: l, tickRotate: s, fontVariant: c, ariaLabel: u, ariaDescription: f, label: h = n.label, labelAnchor: d, labelArrow: p = n.labelArrow, labelOffset: y }) {
        return {
            anchor: t,
            line: e,
            ticks: r,
            tickSize: o,
            tickSpacing: i,
            tickPadding: a,
            tickFormat: l,
            tickRotate: s,
            fontVariant: c,
            ariaLabel: u,
            ariaDescription: f,
            label: h,
            labelAnchor: d,
            labelArrow: p,
            labelOffset: y
        };
    }(l ? r : n, i, a);
    const { line: s } = a;
    e !== uf1 && e !== hf1 || !s || Ti1(s) || t.push(Lh(function(t) {
        const { anchor: n, line: e } = t;
        return {
            anchor: n,
            facetAnchor: n + "-empty",
            stroke: !0 === e ? void 0 : e
        };
    }(a))), t.push(e(a)), l && t.push(e({
        ...a,
        anchor: o,
        label: null
    }));
}
function Jh(t, n, e, r) {
    n && !Ti1(n) && t.push(e(function(t, { stroke: n = Si1(t) ? t : void 0, ticks: e = Kh(t) ? t : void 0, tickSpacing: r, ariaLabel: o, ariaDescription: i }) {
        return {
            stroke: n,
            ticks: e,
            tickSpacing: r,
            ariaLabel: o,
            ariaDescription: i
        };
    }(n, r)));
}
function Kh(t) {
    switch(typeof t){
        case "number":
            return !0;
        case "string":
            return !Si1(t);
    }
    return bi1(t) || "function" == typeof t?.range;
}
function Qh(t, n) {
    const e = `${n}-axis `;
    return t.some((t)=>t.ariaLabel?.startsWith(e));
}
function td(t, n) {
    for (const e of n)for(const n in e.channels){
        const { scale: r } = e.channels[n];
        if (r === t || "projection" === r) return !0;
    }
    return !1;
}
function nd(t) {
    const n = t.domain();
    if (0 === n.length) return [
        0,
        t.bandwidth()
    ];
    let e = t(n[0]), r = t(n[n.length - 1]);
    return r < e && ([e, r] = [
        r,
        e
    ]), [
        e,
        r + t.bandwidth()
    ];
}
const ed = new Map([
    [
        "basis",
        At3
    ],
    [
        "basis-closed",
        Pt1
    ],
    [
        "basis-open",
        Ot1
    ],
    [
        "bundle",
        zt2
    ],
    [
        "bump-x",
        L16
    ],
    [
        "bump-y",
        W15
    ],
    [
        "cardinal",
        Bt1
    ],
    [
        "cardinal-closed",
        Dt3
    ],
    [
        "cardinal-open",
        jt3
    ],
    [
        "catmull-rom",
        Vt2
    ],
    [
        "catmull-rom-closed",
        Ft2
    ],
    [
        "catmull-rom-open",
        Ht2
    ],
    [
        "linear",
        N15
    ],
    [
        "linear-closed",
        Kt2
    ],
    [
        "monotone-x",
        on3
    ],
    [
        "monotone-y",
        hn3
    ],
    [
        "natural",
        an3
    ],
    [
        "step",
        cn3
    ],
    [
        "step-after",
        fn3
    ],
    [
        "step-before",
        un4
    ]
]);
function rd(t = N15, n) {
    if ("function" == typeof t) return t;
    const e = ed.get(`${t}`.toLowerCase());
    if (!e) throw new Error(`unknown curve: ${t}`);
    if (void 0 !== n) {
        if ("beta" in e) return e.beta(n);
        if ("tension" in e) return e.tension(n);
        if ("alpha" in e) return e.alpha(n);
    }
    return e;
}
function od(t = id, n) {
    return "function" != typeof t && "auto" === `${t}`.toLowerCase() ? id : rd(t, n);
}
function id(t) {
    return N15(t);
}
function ad(t = {
    y: "count"
}, n = {}) {
    [t, n] = dd(t, n);
    const { x: e, y: r } = n;
    return hd(pd(e, n, Ao), null, null, r, t, ru(n));
}
function ld(t = {
    x: "count"
}, n = {}) {
    [t, n] = dd(t, n);
    const { x: e, y: r } = n;
    return hd(null, pd(r, n, Ao), e, null, t, ou(n));
}
function sd(t = {
    fill: "count"
}, n = {}) {
    [t, n] = dd(t, n);
    const { x: e, y: r } = function(t) {
        let { x: n, y: e } = t;
        return n = pd(n, t), e = pd(e, t), [n.value, e.value] = ni1(n.value, e.value), {
            x: n,
            y: e
        };
    }(n);
    return hd(e, r, null, null, t, ru(ou(n)));
}
function cd(t, n, e = {}) {
    if (null == e?.interval) return e;
    const { reduce: r = Wa } = e, o = {
        filter: null
    };
    return null != e[n] && (o[n] = r), null != e[`${n}1`] && (o[`${n}1`] = r), null != e[`${n}2`] && (o[`${n}2`] = r), t(o, e);
}
function ud(t = {}) {
    return cd(ad, "y", Cc(t, "x"));
}
function fd(t = {}) {
    return cd(ld, "x", Cc(t, "y"));
}
function hd(t, n, e, r, { data: o = Ia, filter: i = Fa, sort: a, reverse: l, ...s } = {}, c = {}) {
    t = yd(t), n = yd(n), s = function(t, n) {
        return wa(t, n, gd);
    }(s, c), o = xd(o, Ao), a = null == a ? void 0 : gd("sort", a, c), i = null == i ? void 0 : vd("filter", i, c), null != e && xa(s, "x", "x1", "x2") && (e = null), null != r && xa(s, "y", "y1", "y2") && (r = null);
    const [u, f] = fi1(t), [h, d] = fi1(t), [p, y] = fi1(n), [m, g] = fi1(n), [v, x] = null != e ? [
        e,
        "x"
    ] : null != r ? [
        r,
        "y"
    ] : [], [w, b] = fi1(v), { x: k, y: $, z: M, fill: A, stroke: L, x1: E, x2: z, y1: O, y2: S, domain: N, cumulative: C, thresholds: T, interval: R, ...I } = c, [W, j] = fi1(M), [B] = Fo(A), [F] = Fo(L), [D, q] = fi1(B), [_, P] = fi1(F);
    return {
        ..."z" in c && {
            z: W || M
        },
        ..."fill" in c && {
            fill: D || A
        },
        ..."stroke" in c && {
            stroke: _ || L
        },
        ...ta(I, (e, r, c)=>{
            const u = pi1(vo(e, v), c?.[x]), h = vo(e, M), p = vo(e, B), m = vo(e, F), w = Na(s, {
                z: h,
                fill: p,
                stroke: m
            }), k = [], $ = [], A = u && b([]), L = h && j([]), E = p && q([]), z = m && P([]), O = t && f([]), S = t && d([]), N = n && y([]), C = n && g([]), T = function(t, n, e) {
                const r = t?.(e), o = n?.(e);
                return r && o ? function*(t) {
                    const n = r.bin(t);
                    for (const [t, [i, a]] of r.entries()){
                        const r = o.bin(n[t]);
                        for (const [t, [n, l]] of o.entries())yield [
                            r[t],
                            {
                                data: e,
                                x1: i,
                                y1: n,
                                x2: a,
                                y2: l
                            }
                        ];
                    }
                } : r ? function*(t) {
                    const n = r.bin(t);
                    for (const [t, [o, i]] of r.entries())yield [
                        n[t],
                        {
                            data: e,
                            x1: o,
                            x2: i
                        }
                    ];
                } : function*(t) {
                    const n = o.bin(t);
                    for (const [t, [r, i]] of o.entries())yield [
                        n[t],
                        {
                            data: e,
                            y1: r,
                            y2: i
                        }
                    ];
                };
            }(t, n, e);
            let R = 0;
            for (const t of s)t.initialize(e);
            a && a.initialize(e), i && i.initialize(e);
            for (const t of r){
                const n = [];
                for (const n of s)n.scope("facet", t);
                a && a.scope("facet", t), i && i.scope("facet", t);
                for (const [r, l] of $a(t, w))for (const [t, c] of $a(l, u))for (const [l, f] of T(c))if (w && (f.z = r), !i || i.reduce(l, f)) {
                    n.push(R++), $.push(o.reduceIndex(l, e, f)), u && A.push(t), h && L.push(w === h ? r : h[(l.length > 0 ? l : c)[0]]), p && E.push(w === p ? r : p[(l.length > 0 ? l : c)[0]]), m && z.push(w === m ? r : m[(l.length > 0 ? l : c)[0]]), O && (O.push(f.x1), S.push(f.x2)), N && (N.push(f.y1), C.push(f.y2));
                    for (const t of s)t.reduce(l, f);
                    a && a.reduce(l, f);
                }
                k.push(n);
            }
            return Ca(k, a, l), {
                data: $,
                facets: k
            };
        }),
        ...!xa(s, "x") && (u ? {
            x1: u,
            x2: h,
            x: di1(u, h)
        } : {
            x: k,
            x1: E,
            x2: z
        }),
        ...!xa(s, "y") && (p ? {
            y1: p,
            y2: m,
            y: di1(p, m)
        } : {
            y: $,
            y1: O,
            y2: S
        }),
        ...w && {
            [x]: w
        },
        ...Object.fromEntries(s.map(({ name: t, output: n })=>[
                t,
                n
            ]))
    };
}
function dd({ cumulative: t, domain: n, thresholds: e, interval: r, ...o }, i) {
    return [
        o,
        {
            cumulative: t,
            domain: n,
            thresholds: e,
            interval: r,
            ...i
        }
    ];
}
function pd(t, { cumulative: n, domain: e, thresholds: r, interval: o }, i) {
    return void 0 === (t = {
        ...wi1(t)
    }).domain && (t.domain = e), void 0 === t.cumulative && (t.cumulative = n), void 0 === t.thresholds && (t.thresholds = r), void 0 === t.interval && (t.interval = o), void 0 === t.value && (t.value = i), t.thresholds = md(t.thresholds, t.interval), t;
}
function yd(t) {
    if (null == t) return;
    const { value: n, cumulative: e, domain: r = T4, thresholds: o } = t, i = (t)=>{
        let i, a = vo(t, n);
        if (Mi1(a) || function(t) {
            return xi1(t) && "function" == typeof t?.floor && t.floor() instanceof Date;
        }(l = o) || bi1(l) && Mi1(l)) {
            a = Ho(a, Bo, Float64Array);
            let [t, n] = "function" == typeof r ? r(a) : r, e = "function" != typeof o || xi1(o) ? o : o(a, t, n);
            "number" == typeof e && (e = Me4(t, n, e)), xi1(e) && (r === T4 && (t = e.floor(t), n = e.offset(e.floor(n))), e = e.range(t, e.offset(n))), i = e;
        } else {
            a = Io(a);
            let [t, n] = "function" == typeof r ? r(a) : r, e = "function" != typeof o || xi1(o) ? o : o(a, t, n);
            if ("number" == typeof e) if (r === T4) {
                let r = tt2(t, n, e);
                if (isFinite(r)) if (r > 0) {
                    let o = Math.round(t / r), i = Math.round(n / r);
                    o * r <= t || --o, i * r > n || ++i;
                    let a = i - o + 1;
                    e = new Float64Array(a);
                    for(let t = 0; t < a; ++t)e[t] = (o + t) * r;
                } else if (r < 0) {
                    r = -r;
                    let o = Math.round(t * r), i = Math.round(n * r);
                    o / r <= t || --o, i / r > n || ++i;
                    let a = i - o + 1;
                    e = new Float64Array(a);
                    for(let t = 0; t < a; ++t)e[t] = (o + t) / r;
                } else e = [
                    t
                ];
                else e = [
                    t
                ];
            } else e = $8(t, n, e);
            else xi1(e) && (r === T4 && (t = e.floor(t), n = e.offset(e.floor(n))), e = e.range(t, e.offset(n)));
            i = e;
        }
        var l;
        const s = [];
        if (1 === i.length) s.push([
            i[0],
            i[0]
        ]);
        else for(let t = 1; t < i.length; ++t)s.push([
            i[t - 1],
            i[t]
        ]);
        return s.bin = (e < 0 ? Md : e > 0 ? $d : kd)(s, i, a), s;
    };
    return i.label = hi1(n), i;
}
function md(t, n, e = bd) {
    if (void 0 === t) return void 0 === n ? e : vi1(n);
    if ("string" == typeof t) {
        switch(t.toLowerCase()){
            case "freedman-diaconis":
                return pt1;
            case "scott":
                return mt1;
            case "sturges":
                return ot1;
            case "auto":
                return bd;
        }
        return io(t);
    }
    return t;
}
function gd(t, n, e) {
    return ba(t, n, e, vd);
}
function vd(t, n, e) {
    return ka(t, n, e, xd);
}
function xd(t, n) {
    return Ma(t, n, wd);
}
function wd(t) {
    switch(`${t}`.toLowerCase()){
        case "x":
            return Ld;
        case "x1":
            return zd;
        case "x2":
            return Od;
        case "y":
            return Ed;
        case "y1":
            return Sd;
        case "y2":
            return Nd;
        case "z":
            return Ha;
    }
    throw new Error(`invalid bin reduce: ${t}`);
}
function bd(t, n, e) {
    return Math.min(200, mt1(t, n, e));
}
function kd(t, n, e) {
    return n = Io(n), (r)=>{
        const o = t.map(()=>[]);
        for (const t of r)o[l(n, e[t]) - 1]?.push(t);
        return o;
    };
}
function $d(t, n, e) {
    const r = kd(t, n, e);
    return (t)=>{
        const n = r(t);
        for(let t = 1, e = n.length; t < e; ++t){
            const e = n[t - 1], r = n[t];
            for (const t of e)r.push(t);
        }
        return n;
    };
}
function Md(t, n, e) {
    const r = kd(t, n, e);
    return (t)=>{
        const n = r(t);
        for(let t = n.length - 2; t >= 0; --t){
            const e = n[t + 1], r = n[t];
            for (const t of e)r.push(t);
        }
        return n;
    };
}
function Ad(t, n) {
    const e = (+t + +n) / 2;
    return t instanceof Date ? new Date(e) : e;
}
const Ld = {
    reduceIndex: (t, n, { x1: e, x2: r })=>Ad(e, r)
}, Ed = {
    reduceIndex: (t, n, { y1: e, y2: r })=>Ad(e, r)
}, zd = {
    reduceIndex: (t, n, { x1: e })=>e
}, Od = {
    reduceIndex: (t, n, { x2: e })=>e
}, Sd = {
    reduceIndex: (t, n, { y1: e })=>e
}, Nd = {
    reduceIndex: (t, n, { y2: e })=>e
}, Cd = {
    ariaLabel: "area",
    strokeWidth: 1,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: 1
};
class Td extends zc {
    constructor(t, n = {}){
        const { x1: e, y1: r, x2: o, y2: i, z: a, curve: l, tension: s } = n;
        super(t, {
            x1: {
                value: e,
                scale: "x"
            },
            y1: {
                value: r,
                scale: "y"
            },
            x2: {
                value: o,
                scale: "x",
                optional: !0
            },
            y2: {
                value: i,
                scale: "y",
                optional: !0
            },
            z: {
                value: ei1(n),
                optional: !0
            }
        }, n, Cd), this.z = a, this.curve = rd(l, s);
    }
    filter(t) {
        return t;
    }
    render(t, n, e, r, o) {
        const { x1: i, y1: a, x2: l = i, y2: s = a } = e;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n, 0, 0).call((n)=>n.selectAll().data(dc(t, [
                i,
                a,
                l,
                s
            ], this, e)).enter().append("path").call(vc, this).call(fc, this, e).attr("d", M19().curve(this.curve).defined((t)=>t >= 0).x0((t)=>i[t]).y0((t)=>a[t]).x1((t)=>l[t]).y1((t)=>s[t]))).node();
    }
}
function Rd(t, n) {
    return void 0 === n ? Wd(t, {
        x: So,
        y: No
    }) : new Td(t, n);
}
function Id(t, n) {
    const { y: e = Mo, ...r } = fd(n);
    return new Td(t, Kf(Pf1({
        ...r,
        y1: e,
        y2: void 0
    })));
}
function Wd(t, n) {
    const { x: e = Mo, ...r } = ud(n);
    return new Td(t, Qf(Vf({
        ...r,
        x1: e,
        x2: void 0
    })));
}
const jd = {
    ariaLabel: "link",
    fill: "none",
    stroke: "currentColor",
    strokeMiterlimit: 1
};
class Bd extends zc {
    constructor(t, n = {}){
        const { x1: e, y1: r, x2: o, y2: i, curve: a, tension: l } = n;
        super(t, {
            x1: {
                value: e,
                scale: "x"
            },
            y1: {
                value: r,
                scale: "y"
            },
            x2: {
                value: o,
                scale: "x",
                optional: !0
            },
            y2: {
                value: i,
                scale: "y",
                optional: !0
            }
        }, n, jd), this.curve = od(a, l), Vc(this, n);
    }
    project(t, n, e) {
        this.curve !== id && super.project(t, n, e);
    }
    render(t, n, e, r, o) {
        const { x1: i, y1: a, x2: l = i, y2: s = a } = e, { curve: c } = this;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((n)=>n.selectAll().data(t).enter().append("path").call(vc, this).attr("d", c === id && o.projection ? function(t, n, e, r, o) {
                const i = Vr1(t);
                return n = Io(n), e = Io(e), r = Io(r), o = Io(o), (t)=>i({
                        type: "LineString",
                        coordinates: [
                            [
                                n[t],
                                e[t]
                            ],
                            [
                                r[t],
                                o[t]
                            ]
                        ]
                    });
            }(o.projection, i, a, l, s) : (t)=>{
                const n = $16(), e = c(n);
                return e.lineStart(), e.point(i[t], a[t]), e.point(l[t], s[t]), e.lineEnd(), n;
            }).call(uc, this, e).call(Kc, this, e, o)).node();
    }
}
function Fd(t, { x: n, x1: e, x2: r, y: o, y1: i, y2: a, ...l } = {}) {
    return [e, r] = Dd(n, e, r), [i, a] = Dd(o, i, a), new Bd(t, {
        ...l,
        x1: e,
        x2: r,
        y1: i,
        y2: a
    });
}
function Dd(t, n, e) {
    if (void 0 === t) {
        if (void 0 === n) {
            if (void 0 !== e) return [
                e
            ];
        } else if (void 0 === e) return [
            n
        ];
    } else {
        if (void 0 === n) return void 0 === e ? [
            t
        ] : [
            t,
            e
        ];
        if (void 0 === e) return [
            t,
            n
        ];
    }
    return [
        n,
        e
    ];
}
const qd = {
    ariaLabel: "arrow",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeMiterlimit: 1,
    strokeWidth: 1.5
};
class _d extends zc {
    constructor(e, r = {}){
        const { x1: o, y1: i, x2: a, y2: l, bend: s = 0, headAngle: c = 60, headLength: u = 8, inset: f = 0, insetStart: h = f, insetEnd: d = f, sweep: p } = r;
        super(e, {
            x1: {
                value: o,
                scale: "x"
            },
            y1: {
                value: i,
                scale: "y"
            },
            x2: {
                value: a,
                scale: "x",
                optional: !0
            },
            y2: {
                value: l,
                scale: "y",
                optional: !0
            }
        }, r, qd), this.bend = !0 === s ? 22.5 : Math.max(-90, Math.min(90, s)), this.headAngle = +c, this.headLength = +u, this.insetStart = +h, this.insetEnd = +d, this.sweep = function(e = 1) {
            if ("number" == typeof e) return To(Math.sign(e));
            if ("function" == typeof e) return (t, n, r, o)=>Math.sign(e(t, n, r, o));
            switch(_o(e, "sweep", [
                "+x",
                "-x",
                "+y",
                "-y"
            ])){
                case "+x":
                    return (n, e, r)=>r2(n, r);
                case "-x":
                    return (t, e, r)=>o2(t, r);
                case "+y":
                    return (n, e, r, o)=>r2(e, o);
                case "-y":
                    return (t, e, r, o)=>o2(e, o);
            }
        }(p);
    }
    render(t, n, e, r, o) {
        const { x1: i, y1: a, x2: l = i, y2: s = a, SW: c } = e, { strokeWidth: u, bend: f, headAngle: h, headLength: d, insetStart: p, insetEnd: y } = this, m = c ? (t)=>c[t] : To(void 0 === u ? 1 : u), g = h * Pc / 2, v = d / 1.5;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((n)=>n.selectAll().data(t).enter().append("path").call(vc, this).attr("d", (t)=>{
                let n = i[t], e = a[t], r = l[t], o = s[t];
                const c = Math.hypot(r - n, o - e);
                if (c <= p + y) return null;
                let u = Math.atan2(o - e, r - n);
                const h = Math.min(v * m(t), c / 3), d = this.sweep(n, e, r, o) * f * Pc, x = Math.hypot(c / Math.tan(d), c) / 2;
                if (p || y) if (x < 1e5) {
                    const t = Math.sign(d), [i, a] = function([t, n], [e, r], o, i) {
                        const a = e - t, l = r - n, s = Math.hypot(a, l), c = i * Math.sqrt(o * o - s * s / 4) / s;
                        return [
                            (t + e) / 2 - l * c,
                            (n + r) / 2 + a * c
                        ];
                    }([
                        n,
                        e
                    ], [
                        r,
                        o
                    ], x, t);
                    if (p && ([n, e] = Pd([
                        i,
                        a,
                        x
                    ], [
                        n,
                        e,
                        p
                    ], -t * Math.sign(p))), y) {
                        const [n, e] = Pd([
                            i,
                            a,
                            x
                        ], [
                            r,
                            o,
                            y
                        ], t * Math.sign(y));
                        u += Math.atan2(e - a, n - i) - Math.atan2(o - a, r - i), r = n, o = e;
                    }
                } else {
                    const t = r - n, i = o - e, a = Math.hypot(t, i);
                    p && (n += t / a * p, e += i / a * p), y && (r -= t / a * y, o -= i / a * y);
                }
                const w = u + d, b = w + g, k = w - g, $ = r - h * Math.cos(b), M = o - h * Math.sin(b), A = r - h * Math.cos(k), L = o - h * Math.sin(k);
                return `M${n},${e}${x < 1e5 ? `A${x},${x} 0,0,${d > 0 ? 1 : 0} ` : "L"}${r},${o}${h ? `M${$},${M}L${r},${o}L${A},${L}` : ""}`;
            }).call(uc, this, e)).node();
    }
}
function Pd([t, n, e], [r, o, i], a) {
    const l = r - t, s = o - n, c = Math.hypot(l, s), u = (l * l + s * s - i * i + e * e) / (2 * c), f = a * Math.sqrt(e * e - u * u);
    return [
        t + (l * u + s * f) / c,
        n + (s * u - l * f) / c
    ];
}
function Vd(t, { x: n, x1: e, x2: r, y: o, y1: i, y2: a, ...l } = {}) {
    return [e, r] = Dd(n, e, r), [i, a] = Dd(o, i, a), new _d(t, {
        ...l,
        x1: e,
        x2: r,
        y1: i,
        y2: a
    });
}
const Hd = {
    ariaLabel: "bar"
};
class Ud extends zc {
    constructor(t, n, e = {}, r = Hd){
        super(t, n, e, r), yh(this, e), mh(this, e);
    }
    render(t, n, e, r, o) {
        const { rx: i, ry: a, rx1y1: l, rx1y2: s, rx2y1: c, rx2y2: u } = this, f = this._x(n, e, r), h = this._y(n, e, r), d = this._width(n, e, r), p = this._height(n, e, r);
        return Vs("svg:g", o).call(gc, this, r, o).call(this._transform, this, n).call((n)=>n.selectAll().data(t).enter().call(l || s || c || u ? (t)=>t.append("path").call(vc, this).call(gh, f, h, Yd(f, d), Yd(h, p), this).call(uc, this, e) : (t)=>t.append("rect").call(vc, this).attr("x", f).attr("width", d).attr("y", h).attr("height", p).call(wc, "rx", i).call(wc, "ry", a).call(uc, this, e))).node();
    }
    _x(t, { x: n }, { marginLeft: e }) {
        const { insetLeft: r } = this;
        return n ? (t)=>n[t] + r : e + r;
    }
    _y(t, { y: n }, { marginTop: e }) {
        const { insetTop: r } = this;
        return n ? (t)=>n[t] + r : e + r;
    }
    _width({ x: t }, { x: n }, { marginRight: e, marginLeft: r, width: o }) {
        const { insetLeft: i, insetRight: a } = this, l = n && t ? t.bandwidth() : o - e - r;
        return Math.max(0, l - i - a);
    }
    _height({ y: t }, { y: n }, { marginTop: e, marginBottom: r, height: o }) {
        const { insetTop: i, insetBottom: a } = this, l = n && t ? t.bandwidth() : o - e - r;
        return Math.max(0, l - i - a);
    }
}
function Yd(t, n) {
    return "function" == typeof t && "function" == typeof n ? (e)=>t(e) + n(e) : "function" == typeof t ? (e)=>t(e) + n : "function" == typeof n ? (e)=>t + n(e) : t + n;
}
class Xd extends Ud {
    constructor(t, n = {}, e){
        const { x1: r, x2: o, y: i } = n;
        super(t, {
            x1: {
                value: r,
                scale: "x"
            },
            x2: {
                value: o,
                scale: "x"
            },
            y: {
                value: i,
                scale: "y",
                type: "band",
                optional: !0
            }
        }, n, e);
    }
    _transform(t, n, { x: e }) {
        t.call(bc, n, {
            x: e
        }, 0, 0);
    }
    _x({ x: t }, { x1: n, x2: e }, { marginLeft: r }) {
        const { insetLeft: o } = this;
        return hs(t) ? r + o : (t)=>Math.min(n[t], e[t]) + o;
    }
    _width({ x: t }, { x1: n, x2: e }, { marginRight: r, marginLeft: o, width: i }) {
        const { insetLeft: a, insetRight: l } = this;
        return hs(t) ? i - r - o - a - l : (t)=>Math.max(0, Math.abs(e[t] - n[t]) - a - l);
    }
}
class Gd extends Ud {
    constructor(t, n = {}, e){
        const { x: r, y1: o, y2: i } = n;
        super(t, {
            y1: {
                value: o,
                scale: "y"
            },
            y2: {
                value: i,
                scale: "y"
            },
            x: {
                value: r,
                scale: "x",
                type: "band",
                optional: !0
            }
        }, n, e);
    }
    _transform(t, n, { y: e }) {
        t.call(bc, n, {
            y: e
        }, 0, 0);
    }
    _y({ y: t }, { y1: n, y2: e }, { marginTop: r }) {
        const { insetTop: o } = this;
        return hs(t) ? r + o : (t)=>Math.min(n[t], e[t]) + o;
    }
    _height({ y: t }, { y1: n, y2: e }, { marginTop: r, marginBottom: o, height: i }) {
        const { insetTop: a, insetBottom: l } = this;
        return hs(t) ? i - r - o - a - l : (t)=>Math.max(0, Math.abs(e[t] - n[t]) - a - l);
    }
}
function Zd(t, n = {}) {
    return Go(n) || (n = {
        ...n,
        y: Mo,
        x2: Ao
    }), new Xd(t, Kf(fu(Pf1(n))));
}
function Jd(t, n = {}) {
    return Go(n) || (n = {
        ...n,
        x: Mo,
        y2: Ao
    }), new Gd(t, Qf(hu(Vf(n))));
}
const Kd = {
    ariaLabel: "cell"
};
class Qd extends Ud {
    constructor(t, { x: n, y: e, ...r } = {}){
        super(t, {
            x: {
                value: n,
                scale: "x",
                type: "band",
                optional: !0
            },
            y: {
                value: e,
                scale: "y",
                type: "band",
                optional: !0
            }
        }, r, Kd);
    }
    _transform(t, n) {
        t.call(bc, n, {}, 0, 0);
    }
}
function tp(t, { x: n, y: e, ...r } = {}) {
    return [n, e] = ni1(n, e), new Qd(t, {
        ...r,
        x: n,
        y: e
    });
}
function np(t, { x: n = Mo, fill: e, stroke: r, ...o } = {}) {
    return void 0 === e && void 0 === Fo(r)[0] && (e = Ao), new Qd(t, {
        ...o,
        x: n,
        fill: e,
        stroke: r
    });
}
function ep(t, { y: n = Mo, fill: e, stroke: r, ...o } = {}) {
    return void 0 === e && void 0 === Fo(r)[0] && (e = Ao), new Qd(t, {
        ...o,
        y: n,
        fill: e,
        stroke: r
    });
}
const rp = {
    ariaLabel: "dot",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5
};
function op(t) {
    return void 0 === t.sort && void 0 === t.reverse ? ua({
        channel: "-r"
    }, t) : t;
}
class ip extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, r: o, rotate: i, symbol: a = Z17, frameAnchor: l } = n, [s, c] = Do(i, 0), [u, f] = function(t) {
            if (null == t || Ji1(t)) return [
                void 0,
                t
            ];
            if ("string" == typeof t) {
                const n = Zi1.get(`${t}`.toLowerCase());
                if (n) return [
                    void 0,
                    n
                ];
            }
            return [
                t,
                void 0
            ];
        }(a), [h, d] = Do(o, null == u ? 3 : 4.5);
        super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y: {
                value: r,
                scale: "y",
                optional: !0
            },
            r: {
                value: h,
                scale: "r",
                filter: Br2,
                optional: !0
            },
            rotate: {
                value: s,
                optional: !0
            },
            symbol: {
                value: u,
                scale: "auto",
                optional: !0
            }
        }, op(n), rp), this.r = d, this.rotate = c, this.symbol = f, this.frameAnchor = Ii1(l);
        const { channels: p } = this, { symbol: y } = p;
        if (y) {
            const { fill: t, stroke: n } = p;
            y.hint = {
                fill: t ? t.value === y.value ? "color" : "currentColor" : this.fill ?? "currentColor",
                stroke: n ? n.value === y.value ? "color" : "currentColor" : this.stroke ?? "none"
            };
        }
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, r: c, rotate: u, symbol: f } = e, { r: h, rotate: d, symbol: p } = this, [y, m] = Ec(this, r), g = p === Z17, v = c ? void 0 : h * h * Math.PI;
        return Fr2(h) && (t = []), Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i,
            y: s && a
        }).call((n)=>n.selectAll().data(t).enter().append(g ? "circle" : "path").call(vc, this).call(g ? (t)=>{
                t.attr("cx", l ? (t)=>l[t] : y).attr("cy", s ? (t)=>s[t] : m).attr("r", c ? (t)=>c[t] : h);
            } : (t)=>{
                t.attr("transform", bu`translate(${l ? (t)=>l[t] : y},${s ? (t)=>s[t] : m})${u ? (t)=>` rotate(${u[t]})` : d ? ` rotate(${d})` : ""}`).attr("d", c && f ? (t)=>{
                    const n = $16();
                    return f[t].draw(n, c[t] * c[t] * Math.PI), n;
                } : c ? (t)=>{
                    const n = $16();
                    return p.draw(n, c[t] * c[t] * Math.PI), n;
                } : f ? (t)=>{
                    const n = $16();
                    return f[t].draw(n, v), n;
                } : (()=>{
                    const t = $16();
                    return p.draw(t, v), t;
                })());
            }).call(uc, this, e)).node();
    }
}
function ap(t, { x: n, y: e, ...r } = {}) {
    return void 0 === r.frameAnchor && ([n, e] = ni1(n, e)), new ip(t, {
        ...r,
        x: n,
        y: e
    });
}
function lp(t, { x: n = Ao, ...e } = {}) {
    return new ip(t, pu({
        ...e,
        x: n
    }));
}
function sp(t, { y: n = Ao, ...e } = {}) {
    return new ip(t, du({
        ...e,
        y: n
    }));
}
function cp(t, n) {
    return ap(t, {
        ...n,
        symbol: "circle"
    });
}
function up(t, n) {
    return ap(t, {
        ...n,
        symbol: "hexagon"
    });
}
const fp = {
    ariaLabel: "line",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: 1
};
class hp extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, z: o, curve: i, tension: a } = n;
        super(t, {
            x: {
                value: e,
                scale: "x"
            },
            y: {
                value: r,
                scale: "y"
            },
            z: {
                value: ei1(n),
                optional: !0
            }
        }, n, fp), this.z = o, this.curve = od(i, a), Vc(this, n);
    }
    filter(t) {
        return t;
    }
    project(t, n, e) {
        this.curve !== id && super.project(t, n, e);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = e, { curve: l } = this;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((n)=>n.selectAll().data(dc(t, [
                i,
                a
            ], this, e)).enter().append("path").call(vc, this).call(fc, this, e).call(Qc, this, e, o).attr("d", l === id && o.projection ? function(t, n, e) {
                const r = Vr1(t);
                return n = Io(n), e = Io(e), (t)=>{
                    let o = [];
                    const i = [
                        o
                    ];
                    for (const r of t)-1 === r ? (o = [], i.push(o)) : o.push([
                        n[r],
                        e[r]
                    ]);
                    return r({
                        type: "MultiLineString",
                        coordinates: i
                    });
                };
            }(o.projection, i, a) : A17().curve(l).defined((t)=>t >= 0).x((t)=>i[t]).y((t)=>a[t]))).node();
    }
}
function dp(t, { x: n, y: e, ...r } = {}) {
    return [n, e] = ni1(n, e), new hp(t, {
        ...r,
        x: n,
        y: e
    });
}
function pp(t, { x: n = Ao, y: e = Mo, ...r } = {}) {
    return new hp(t, fd({
        ...r,
        x: n,
        y: e
    }));
}
function yp(t, { x: n = Mo, y: e = Ao, ...r } = {}) {
    return new hp(t, ud({
        ...r,
        x: n,
        y: e
    }));
}
function mp(t, n) {
    n = function({ x: t, y: n, color: e, size: r, fx: o, fy: i, mark: a } = {}) {
        Ko(t) || (t = wp(t));
        Ko(n) || (n = wp(n));
        Ko(e) || (e = Si1(e) ? {
            color: e
        } : wp(e));
        Ko(r) || (r = wp(r));
        Ko(o) && ({ value: o } = wp(o));
        Ko(i) && ({ value: i } = wp(i));
        null != a && (a = `${a}`.toLowerCase());
        return {
            x: t,
            y: n,
            color: e,
            size: r,
            fx: o,
            fy: i,
            mark: a
        };
    }(n);
    const { x: e, y: r, color: o, size: i } = n, a = xp(t, e), l = xp(t, r), s = xp(t, o), c = xp(t, i);
    let u, f, h, { fx: d, fy: p, x: { value: y, reduce: m, zero: g, ...v }, y: { value: x, reduce: w, zero: b, ...k }, color: { value: $, color: M, reduce: A }, size: { value: L, reduce: E }, mark: z } = n;
    if (void 0 === m && (m = null == w && null == y && null == L && null != x ? "count" : null), void 0 === w && (w = null == m && null == x && null == L && null != y ? "count" : null), void 0 !== E || null != L || null != A || null != m || null != w || null != y && !$i1(a) || null != x && !$i1(l) || (E = "count"), void 0 === g && (g = !!bp(m) || void 0), void 0 === b && (b = !!bp(w) || void 0), null == y && null == x) throw new Error("must specify x or y");
    if (null != m && null == x) throw new Error("reducing x requires y");
    if (null != w && null == y) throw new Error("reducing y requires x");
    switch(void 0 === z && (z = null != L || null != E ? "dot" : bp(m) || bp(w) || null != A ? "bar" : null != y && null != x ? $i1(a) || $i1(l) || null == m && null == w && !vp(a) && !vp(l) ? "dot" : "line" : null != y || null != x ? "rule" : null), z){
        case "dot":
            h = ap, f = "stroke";
            break;
        case "line":
            h = a && l || null != m || null != w ? b || null != w || a && vp(a) ? yp : g || null != m || l && vp(l) ? pp : dp : a ? pp : yp, f = "stroke", $p(s) && (u = null);
            break;
        case "area":
            h = !b && null == w && (g || null != m || l && vp(l)) ? Id : Wd, f = "fill", $p(s) && (u = null);
            break;
        case "rule":
            h = a ? vu : xu, f = "stroke";
            break;
        case "bar":
            h = null != m ? $i1(l) ? kp(m) && a && $i1(a) ? tp : Zd : bh : null != w ? $i1(a) ? kp(w) && l && $i1(l) ? tp : Jd : kh : null != A || null != E ? a && $i1(a) && l && $i1(l) ? tp : a && $i1(a) ? Jd : l && $i1(l) ? Zd : wh : !a || !Ei1(a) || l && Ei1(l) ? !l || !Ei1(l) || a && Ei1(a) ? tp : Jd : Zd, f = "fill";
            break;
        default:
            throw new Error(`invalid mark: ${z}`);
    }
    let O, S = {
        fx: d,
        fy: p,
        x: a ?? void 0,
        y: l ?? void 0,
        [f]: s ?? M,
        z: u,
        r: c ?? void 0,
        tip: !0
    }, N = {
        [f]: A ?? void 0,
        r: E ?? void 0
    };
    if (null != m && null != w) throw new Error("cannot reduce both x and y");
    return null != w ? (N.y = w, O = $i1(a) ? ya : ad) : null != m ? (N.x = m, O = $i1(l) ? ma : ld) : null == A && null == E || (a && l ? O = $i1(a) && $i1(l) ? ga : $i1(a) ? ld : $i1(l) ? ad : sd : a ? O = $i1(a) ? ya : ad : l && (O = $i1(l) ? ma : ld)), O !== sd && O !== ad || (S.x = {
        value: a,
        ...v
    }), O !== sd && O !== ld || (S.y = {
        value: l,
        ...k
    }), void 0 === g && (g = a && !(O === sd || O === ad) && (h === Zd || h === Id || h === bh || h === xu)), void 0 === b && (b = l && !(O === sd || O === ld) && (h === Jd || h === Wd || h === kh || h === vu)), {
        fx: d ?? null,
        fy: p ?? null,
        x: {
            value: y ?? null,
            reduce: m ?? null,
            zero: !!g,
            ...v
        },
        y: {
            value: x ?? null,
            reduce: w ?? null,
            zero: !!b,
            ...k
        },
        color: {
            value: $ ?? null,
            reduce: A ?? null,
            ...void 0 !== M && {
                color: M
            }
        },
        size: {
            value: L ?? null,
            reduce: E ?? null
        },
        mark: z,
        markImpl: Ap[h],
        markOptions: S,
        transformImpl: Ap[O],
        transformOptions: N,
        colorMode: f
    };
}
function gp(t, n) {
    const e = mp(t, n), { fx: r, fy: o, x: { zero: i }, y: { zero: a }, markOptions: l, transformOptions: s, colorMode: c } = e, u = Mp[e.markImpl], f = Mp[e.transformImpl], h = null != r || null != o ? Lh({
        strokeOpacity: .1
    }) : null, d = [
        i ? vu([
            0
        ]) : null,
        a ? xu([
            0
        ]) : null
    ], p = u(t, f ? f(s, l) : l);
    return "stroke" === c ? Oc(h, d, p) : Oc(h, p, d);
}
function vp(n) {
    let e, r;
    for (const o of n){
        if (null == o) continue;
        if (void 0 === e) {
            e = o;
            continue;
        }
        const n = Math.sign(r2(e, o));
        if (n) {
            if (void 0 !== r && n !== r) return !1;
            e = o, r = n;
        }
    }
    return !0;
}
function xp(t, n) {
    const e = vo(t, n.value);
    return e && (e.label = hi1(n.value)), e;
}
function wp(t) {
    return function(t) {
        if (null == t) return !1;
        if ("function" == typeof t.reduceIndex) return !0;
        if ("function" == typeof t.reduce && Zo(t)) return !0;
        if (/^p\d{2}$/i.test(t)) return !0;
        switch(`${t}`.toLowerCase()){
            case "first":
            case "last":
            case "count":
            case "distinct":
            case "sum":
            case "proportion":
            case "proportion-facet":
            case "deviation":
            case "min":
            case "min-index":
            case "max":
            case "max-index":
            case "mean":
            case "median":
            case "variance":
            case "mode":
                return !0;
        }
        return !1;
    }(t) ? {
        reduce: t
    } : {
        value: t
    };
}
function bp(t) {
    return /^(?:distinct|count|sum|proportion)$/i.test(t);
}
function kp(t) {
    return /^(?:first|last|mode)$/i.test(t);
}
function $p(t) {
    return !!t && new t1(t).size > t.length >> 1;
}
const Mp = {
    dot: ap,
    line: dp,
    lineX: pp,
    lineY: yp,
    areaX: Id,
    areaY: Wd,
    ruleX: vu,
    ruleY: xu,
    barX: Zd,
    barY: Jd,
    rect: wh,
    rectX: bh,
    rectY: kh,
    cell: tp,
    bin: sd,
    binX: ad,
    binY: ld,
    group: ga,
    groupX: ya,
    groupY: ma
}, Ap = Object.fromEntries(Object.entries(Mp).map(([t, n])=>[
        n,
        t
    ]));
function Lp(t, n = {}) {
    let { x: e, x1: r, x2: o } = n;
    void 0 === e && void 0 === r && void 0 === o && (n = {
        ...n,
        x: e = Ao
    });
    const i = {};
    return null != e && (i.x = t), null != r && (i.x1 = t), null != o && (i.x2 = t), zp(i, n);
}
function Ep(t, n = {}) {
    let { y: e, y1: r, y2: o } = n;
    void 0 === e && void 0 === r && void 0 === o && (n = {
        ...n,
        y: e = Ao
    });
    const i = {};
    return null != e && (i.y = t), null != r && (i.y1 = t), null != o && (i.y2 = t), zp(i, n);
}
function zp(t = {}, n = {}) {
    const e = ei1(n), r = Object.entries(t).map(([t, e])=>{
        const r = ci1(t, n);
        if (null == r) throw new Error(`missing channel: ${t}`);
        const [o, i] = ui1(r);
        return {
            key: t,
            input: r,
            output: o,
            setOutput: i,
            map: Op(e)
        };
    });
    return {
        ...ta(n, (t, n)=>{
            const o = vo(t, e), i = r.map(({ input: n })=>vo(t, n)), a = r.map(({ setOutput: n })=>n(new Array(t.length)));
            for (const t of n)for (const n of o ? q7(t, (t)=>o[t]).values() : [
                t
            ])r.forEach(({ map: t }, e)=>t.mapIndex(n, i[e], a[e]));
            return {
                data: t,
                facets: n
            };
        }),
        ...Object.fromEntries(r.map(({ key: t, output: n })=>[
                t,
                n
            ]))
    };
}
function Op(t) {
    if (null == t) throw new Error("missing map");
    if ("function" == typeof t.mapIndex) return t;
    if ("function" == typeof t.map && Zo(t)) return function(t) {
        return console.warn("deprecated map interface; implement mapIndex instead."), {
            mapIndex: t.map.bind(t)
        };
    }(t);
    if ("function" == typeof t) return Sp(ai1(t));
    switch(`${t}`.toLowerCase()){
        case "cumsum":
            return Np;
        case "rank":
            return Sp((t, n)=>Et1(t, (t)=>n[t]));
        case "quantile":
            return Sp((t, n)=>(function(t, n) {
                    const e = v5(t, n) - 1;
                    return Et1(t, n).map((t)=>t / e);
                })(t, (t)=>n[t]));
    }
    throw new Error(`invalid map: ${t}`);
}
function Sp(t) {
    return {
        mapIndex (n, e, r) {
            const o = t(n, e);
            if (o.length !== n.length) throw new Error("map function returned a mismatched length");
            for(let t = 0, e = n.length; t < e; ++t)r[n[t]] = o[t];
        }
    };
}
const Np = {
    mapIndex (t, n, e) {
        let r = 0;
        for (const o of t)e[o] = r += n[o];
    }
};
function Cp(t = {}, n) {
    return 1 === arguments.length && (n = t), Lp(Rp(t), n);
}
function Tp(t = {}, n) {
    return 1 === arguments.length && (n = t), Ep(Rp(t), n);
}
function Rp(t = {}) {
    "number" == typeof t && (t = {
        k: t
    });
    let { k: n, reduce: e, shift: r, anchor: o, strict: i } = t;
    if (void 0 === o && void 0 !== r && (o = function(t) {
        switch(`${t}`.toLowerCase()){
            case "centered":
                return "middle";
            case "leading":
                return "start";
            case "trailing":
                return "end";
        }
        throw new Error(`invalid shift: ${t}`);
    }(r), Rl(`Warning: the shift option is deprecated; please use anchor "${o}" instead.`)), !((n = Math.floor(n)) > 0)) throw new Error(`invalid k: ${n}`);
    return (function(t = "mean") {
        if ("string" == typeof t) {
            if (/^p\d{2}$/i.test(t)) return Ip(Ro(t));
            switch(t.toLowerCase()){
                case "deviation":
                    return Ip(E3);
                case "max":
                    return Wp((t, n)=>ft1(t, (t)=>n[t]));
                case "mean":
                    return Bp;
                case "median":
                    return Ip(vt1);
                case "min":
                    return Wp((t, n)=>ut1(t, (t)=>n[t]));
                case "mode":
                    return Wp((t, n)=>At1(t, (t)=>n[t]));
                case "sum":
                    return jp;
                case "variance":
                    return Ip(N4);
                case "difference":
                    return Pp;
                case "ratio":
                    return Vp;
                case "first":
                    return Hp;
                case "last":
                    return Up;
            }
        }
        if ("function" != typeof t) throw new Error(`invalid reduce: ${t}`);
        return Wp(ai1(t));
    })(e)(n, function(t = "middle", n) {
        switch(`${t}`.toLowerCase()){
            case "middle":
                return n - 1 >> 1;
            case "start":
                return 0;
            case "end":
                return n - 1;
        }
        throw new Error(`invalid anchor: ${t}`);
    }(o, n), i);
}
function Ip(t) {
    return (n, e, r)=>r ? {
            mapIndex (r, o, i) {
                const a = (t)=>null == o[t] ? NaN : +o[t];
                let l = 0;
                for(let t = 0; t < n - 1; ++t)isNaN(a(t)) && ++l;
                for(let o = 0, s = r.length - n + 1; o < s; ++o)isNaN(a(o + n - 1)) && ++l, i[r[o + e]] = 0 === l ? t(li1(r, o, o + n), a) : NaN, isNaN(a(o)) && --l;
            }
        } : {
            mapIndex (r, o, i) {
                const a = (t)=>null == o[t] ? NaN : +o[t];
                for(let o = -e; o < 0; ++o)i[r[o + e]] = t(li1(r, 0, o + n), a);
                for(let o = 0, l = r.length - e; o < l; ++o)i[r[o + e]] = t(li1(r, o, o + n), a);
            }
        };
}
function Wp(t) {
    return (n, e, r)=>r ? {
            mapIndex (r, o, i) {
                let a = 0;
                for(let t = 0; t < n - 1; ++t)a += Tr2(o[r[t]]);
                for(let l = 0, s = r.length - n + 1; l < s; ++l)a += Tr2(o[r[l + n - 1]]), a === n && (i[r[l + e]] = t(li1(r, l, l + n), o)), a -= Tr2(o[r[l]]);
            }
        } : {
            mapIndex (r, o, i) {
                for(let a = -e; a < 0; ++a)i[r[a + e]] = t(li1(r, 0, a + n), o);
                for(let a = 0, l = r.length - e; a < l; ++a)i[r[a + e]] = t(li1(r, a, a + n), o);
            }
        };
}
function jp(t, n, e) {
    return e ? {
        mapIndex (e, r, o) {
            let i = 0, a = 0;
            for(let n = 0; n < t - 1; ++n){
                const t = r[e[n]];
                null === t || isNaN(t) ? ++i : a += +t;
            }
            for(let l = 0, s = e.length - t + 1; l < s; ++l){
                const s = r[e[l]], c = r[e[l + t - 1]];
                null === c || isNaN(c) ? ++i : a += +c, o[e[l + n]] = 0 === i ? a : NaN, null === s || isNaN(s) ? --i : a -= +s;
            }
        }
    } : {
        mapIndex (e, r, o) {
            let i = 0;
            const a = e.length;
            for(let o = 0, l = Math.min(a, t - n - 1); o < l; ++o)i += +r[e[o]] || 0;
            for(let l = -n, s = a - n; l < s; ++l)i += +r[e[l + t - 1]] || 0, o[e[l + n]] = i, i -= +r[e[l]] || 0;
        }
    };
}
function Bp(t, n, e) {
    if (e) {
        const r = jp(t, n, e);
        return {
            mapIndex (e, o, i) {
                r.mapIndex(e, o, i);
                for(let r = 0, o = e.length - t + 1; r < o; ++r)i[e[r + n]] /= t;
            }
        };
    }
    return {
        mapIndex (e, r, o) {
            let i = 0, a = 0;
            const l = e.length;
            for(let o = 0, s = Math.min(l, t - n - 1); o < s; ++o){
                let t = r[e[o]];
                null === t || isNaN(t = +t) || (i += t, ++a);
            }
            for(let s = -n, c = l - n; s < c; ++s){
                let l = r[e[s + t - 1]], c = r[e[s]];
                null === l || isNaN(l = +l) || (i += l, ++a), o[e[s + n]] = i / a, null === c || isNaN(c = +c) || (i -= c, --a);
            }
        }
    };
}
function Fp(t, n, e, r) {
    for(let o = e + r; e < o; ++e){
        const r = t[n[e]];
        if (Tr2(r)) return r;
    }
}
function Dp(t, n, e, r) {
    for(let o = e + r - 1; o >= e; --o){
        const e = t[n[o]];
        if (Tr2(e)) return e;
    }
}
function qp(t, n, e, r) {
    for(let o = e + r; e < o; ++e){
        let r = t[n[e]];
        if (null !== r && !isNaN(r = +r)) return r;
    }
}
function _p(t, n, e, r) {
    for(let o = e + r - 1; o >= e; --o){
        let e = t[n[o]];
        if (null !== e && !isNaN(e = +e)) return e;
    }
}
function Pp(t, n, e) {
    return e ? {
        mapIndex (e, r, o) {
            for(let i = 0, a = e.length - t; i < a; ++i){
                const a = r[e[i]], l = r[e[i + t - 1]];
                o[e[i + n]] = null === a || null === l ? NaN : l - a;
            }
        }
    } : {
        mapIndex (e, r, o) {
            for(let i = -n, a = e.length - t + n + 1; i < a; ++i)o[e[i + n]] = _p(r, e, i, t) - qp(r, e, i, t);
        }
    };
}
function Vp(t, n, e) {
    return e ? {
        mapIndex (e, r, o) {
            for(let i = 0, a = e.length - t; i < a; ++i){
                const a = r[e[i]], l = r[e[i + t - 1]];
                o[e[i + n]] = null === a || null === l ? NaN : l / a;
            }
        }
    } : {
        mapIndex (e, r, o) {
            for(let i = -n, a = e.length - t + n + 1; i < a; ++i)o[e[i + n]] = _p(r, e, i, t) / qp(r, e, i, t);
        }
    };
}
function Hp(t, n, e) {
    return e ? {
        mapIndex (e, r, o) {
            for(let i = 0, a = e.length - t; i < a; ++i)o[e[i + n]] = r[e[i]];
        }
    } : {
        mapIndex (e, r, o) {
            for(let i = -n, a = e.length - t + n + 1; i < a; ++i)o[e[i + n]] = Fp(r, e, i, t);
        }
    };
}
function Up(t, n, e) {
    return e ? {
        mapIndex (e, r, o) {
            for(let i = 0, a = e.length - t; i < a; ++i)o[e[i + n]] = r[e[i + t - 1]];
        }
    } : {
        mapIndex (e, r, o) {
            for(let i = -n, a = e.length - t + n + 1; i < a; ++i)o[e[i + n]] = Dp(r, e, i, t);
        }
    };
}
const Gp = "currentColor", Jp = !0, Kp = "end";
function Qp(t, { x: n = Ao, y: e, k: r = 2, color: o = Gp, opacity: i = .2, fill: a = o, fillOpacity: l = i, stroke: s = o, strokeOpacity: c, strokeWidth: u, ...f } = {}) {
    return Oc(Ci1(a) ? null : Id(t, zp({
        x1: ny({
            k: -r,
            ...f
        }),
        x2: ny({
            k: r,
            ...f
        })
    }, {
        x1: n,
        x2: n,
        y: e,
        fill: a,
        fillOpacity: l,
        ...f
    })), Ci1(s) ? null : pp(t, zp({
        x: ny(f)
    }, {
        x: n,
        y: e,
        stroke: s,
        strokeOpacity: c,
        strokeWidth: u,
        ...f
    })));
}
function ty(t, { x: n, y: e = Ao, k: r = 2, color: o = Gp, opacity: i = .2, fill: a = o, fillOpacity: l = i, stroke: s = o, strokeOpacity: c, strokeWidth: u, ...f } = {}) {
    return Oc(Ci1(a) ? null : Wd(t, zp({
        y1: ny({
            k: -r,
            ...f
        }),
        y2: ny({
            k: r,
            ...f
        })
    }, {
        x: n,
        y1: e,
        y2: e,
        fill: a,
        fillOpacity: l,
        ...f
    })), Ci1(s) ? null : yp(t, zp({
        y: ny(f)
    }, {
        x: n,
        y: e,
        stroke: s,
        strokeOpacity: c,
        strokeWidth: u,
        ...f
    })));
}
function ny({ n: t = 20, k: n = 0, strict: e = Jp, anchor: r = Kp } = {}) {
    return Rp({
        k: t,
        reduce: (t)=>Mt(t) + n * (E3(t) || 0),
        strict: e,
        anchor: r
    });
}
const ey = {
    ariaLabel: "tick",
    fill: null,
    stroke: "currentColor"
};
class ry extends zc {
    constructor(t, n, e){
        super(t, n, e, ey), Vc(this, e);
    }
    render(t, n, e, r, o) {
        return Vs("svg:g", o).call(gc, this, r, o).call(this._transform, this, n).call((i)=>i.selectAll().data(t).enter().append("line").call(vc, this).attr("x1", this._x1(n, e, r)).attr("x2", this._x2(n, e, r)).attr("y1", this._y1(n, e, r)).attr("y2", this._y2(n, e, r)).call(uc, this, e).call(Kc, this, e, o)).node();
    }
}
class oy extends ry {
    constructor(t, n = {}){
        const { x: e, y: r, inset: o = 0, insetTop: i = o, insetBottom: a = o } = n;
        super(t, {
            x: {
                value: e,
                scale: "x"
            },
            y: {
                value: r,
                scale: "y",
                type: "band",
                optional: !0
            }
        }, n), this.insetTop = Oo(i), this.insetBottom = Oo(a);
    }
    _transform(t, n, { x: e }) {
        t.call(bc, n, {
            x: e
        }, rc, 0);
    }
    _x1(t, { x: n }) {
        return (t)=>n[t];
    }
    _x2(t, { x: n }) {
        return (t)=>n[t];
    }
    _y1({ y: t }, { y: n }, { marginTop: e }) {
        const { insetTop: r } = this;
        return n && t ? (t)=>n[t] + r : e + r;
    }
    _y2({ y: t }, { y: n }, { height: e, marginBottom: r }) {
        const { insetBottom: o } = this;
        return n && t ? (e)=>n[e] + t.bandwidth() - o : e - r - o;
    }
}
class iy extends ry {
    constructor(t, n = {}){
        const { x: e, y: r, inset: o = 0, insetRight: i = o, insetLeft: a = o } = n;
        super(t, {
            y: {
                value: r,
                scale: "y"
            },
            x: {
                value: e,
                scale: "x",
                type: "band",
                optional: !0
            }
        }, n), this.insetRight = Oo(i), this.insetLeft = Oo(a);
    }
    _transform(t, n, { y: e }) {
        t.call(bc, n, {
            y: e
        }, 0, rc);
    }
    _x1({ x: t }, { x: n }, { marginLeft: e }) {
        const { insetLeft: r } = this;
        return n && t ? (t)=>n[t] + r : e + r;
    }
    _x2({ x: t }, { x: n }, { width: e, marginRight: r }) {
        const { insetRight: o } = this;
        return n && t ? (e)=>n[e] + t.bandwidth() - o : e - r - o;
    }
    _y1(t, { y: n }) {
        return (t)=>n[t];
    }
    _y2(t, { y: n }) {
        return (t)=>n[t];
    }
}
function ay(t, { x: n = Ao, ...e } = {}) {
    return new oy(t, {
        ...e,
        x: n
    });
}
function ly(t, { y: n = Ao, ...e } = {}) {
    return new iy(t, {
        ...e,
        y: n
    });
}
function sy(t, { x: n = Ao, y: e = null, r: r, fill: o = "#ccc", fillOpacity: i, stroke: a = "currentColor", strokeOpacity: l, strokeWidth: s = 2, sort: c, ...u } = {}) {
    const f = null != e ? ma : pa;
    return Oc(xu(t, f({
        x1: fy,
        x2: hy
    }, {
        x: n,
        y: e,
        stroke: a,
        strokeOpacity: l,
        ...u
    })), Zd(t, f({
        x1: "p25",
        x2: "p75"
    }, {
        x: n,
        y: e,
        fill: o,
        fillOpacity: i,
        ...u
    })), ay(t, f({
        x: "p50"
    }, {
        x: n,
        y: e,
        stroke: a,
        strokeOpacity: l,
        strokeWidth: s,
        sort: c,
        ...u
    })), ap(t, zp({
        x: uy
    }, {
        x: n,
        y: e,
        z: e,
        r: r,
        stroke: a,
        strokeOpacity: l,
        ...u
    })));
}
function cy(t, { y: n = Ao, x: e = null, r: r, fill: o = "#ccc", fillOpacity: i, stroke: a = "currentColor", strokeOpacity: l, strokeWidth: s = 2, sort: c, ...u } = {}) {
    const f = null != e ? ya : pa;
    return Oc(vu(t, f({
        y1: fy,
        y2: hy
    }, {
        x: e,
        y: n,
        stroke: a,
        strokeOpacity: l,
        ...u
    })), Jd(t, f({
        y1: "p25",
        y2: "p75"
    }, {
        x: e,
        y: n,
        fill: o,
        fillOpacity: i,
        ...u
    })), ly(t, f({
        y: "p50"
    }, {
        x: e,
        y: n,
        stroke: a,
        strokeOpacity: l,
        strokeWidth: s,
        sort: c,
        ...u
    })), ap(t, zp({
        y: uy
    }, {
        x: e,
        y: n,
        z: e,
        r: r,
        stroke: a,
        strokeOpacity: l,
        ...u
    })));
}
function uy(t) {
    const n = fy(t), e = hy(t);
    return t.map((t)=>t < n || t > e ? t : NaN);
}
function fy(t) {
    const n = 2.5 * dy(t) - 1.5 * py(t);
    return ut1(t, (t)=>t >= n ? t : NaN);
}
function hy(t) {
    const n = 2.5 * py(t) - 1.5 * dy(t);
    return ft1(t, (t)=>t <= n ? t : NaN);
}
function dy(t) {
    return ht1(t, .25);
}
function py(t) {
    return ht1(t, .75);
}
const yy = {
    ariaLabel: "raster",
    stroke: null,
    pixelSize: 1
};
function my(t, n) {
    const e = +t;
    if (isNaN(e)) throw new Error(`invalid ${n}: ${t}`);
    return e;
}
function gy(t, n) {
    const e = Math.floor(t);
    if (isNaN(e)) throw new Error(`invalid ${n}: ${t}`);
    return e;
}
class vy extends zc {
    constructor(t, n, e = {}, r){
        let { width: o, height: i, x: a, y: l, x1: s = null == a ? 0 : void 0, y1: c = null == l ? 0 : void 0, x2: u = null == a ? o : void 0, y2: f = null == l ? i : void 0, pixelSize: h = r.pixelSize, blur: d = 0, interpolate: p } = e;
        if (null != o && (o = gy(o, "width")), null != i && (i = gy(i, "height")), null != s && (s = my(s, "x1")), null != c && (c = my(c, "y1")), null != u && (u = my(u, "x2")), null != f && (f = my(f, "y2")), null == a && (null == s || null == u)) throw new Error("missing x");
        if (null == l && (null == c || null == f)) throw new Error("missing y");
        null != t && null != o && null != i && (void 0 === a && null != s && null != u && (a = function(t, n, e) {
            return {
                transform (r) {
                    const o = r.length, i = new Float64Array(o), a = (n - t) / e, l = t + a / 2;
                    for(let t = 0; t < o; ++t)i[t] = t % e * a + l;
                    return i;
                }
            };
        }(s, u, o)), void 0 === l && null != c && null != f && (l = function(t, n, e, r) {
            return {
                transform (o) {
                    const i = o.length, a = new Float64Array(i), l = (n - t) / r, s = t + l / 2;
                    for(let t = 0; t < i; ++t)a[t] = Math.floor(t / e) % r * l + s;
                    return a;
                }
            };
        }(c, f, o, i))), super(t, {
            x: {
                value: a,
                scale: "x",
                optional: !0
            },
            y: {
                value: l,
                scale: "y",
                optional: !0
            },
            x1: {
                value: null == s ? null : [
                    s
                ],
                scale: "x",
                optional: !0,
                filter: null
            },
            y1: {
                value: null == c ? null : [
                    c
                ],
                scale: "y",
                optional: !0,
                filter: null
            },
            x2: {
                value: null == u ? null : [
                    u
                ],
                scale: "x",
                optional: !0,
                filter: null
            },
            y2: {
                value: null == f ? null : [
                    f
                ],
                scale: "y",
                optional: !0,
                filter: null
            },
            ...n
        }, e, r), this.width = o, this.height = i, this.pixelSize = my(h, "pixelSize"), this.blur = my(d, "blur"), this.interpolate = null == a || null == l ? null : function(t) {
            if ("function" == typeof t) return t;
            if (null == t) return Ay;
            switch(`${t}`.toLowerCase()){
                case "none":
                    return Ay;
                case "nearest":
                    return Oy;
                case "barycentric":
                    return Ly();
                case "random-walk":
                    return Sy();
            }
            throw new Error(`invalid interpolate: ${t}`);
        }(p);
    }
}
class xy extends vy {
    constructor(t, n = {}){
        const { imageRendering: e } = n;
        if (null == t) {
            const { fill: t, fillOpacity: e } = n;
            void 0 !== Do(e)[0] && (n = My("fillOpacity", n)), void 0 !== Fo(t)[0] && (n = My("fill", n));
        }
        super(t, void 0, n, yy), this.imageRendering = kc(e, "auto");
    }
    scale(t, { color: n, ...e }, r) {
        return super.scale(t, e, r);
    }
    render(t, n, e, r, o) {
        const i = n[e.channels.fill?.scale] ?? ((t)=>t), { x: a, y: l } = e, { document: s } = o, [c, u, f, h] = ky(e, r, o), d = f - c, p = h - u, { pixelSize: y, width: m = Math.round(Math.abs(d) / y), height: g = Math.round(Math.abs(p) / y) } = this, v = m * g;
        let { fill: x, fillOpacity: w } = e, b = 0;
        if (this.interpolate) {
            const n = m / d, e = g / p, r = Ho(a, (t)=>(t - c) * n, Float64Array), o = Ho(l, (t)=>(t - u) * e, Float64Array);
            x && (x = this.interpolate(t, m, g, r, o, x)), w && (w = this.interpolate(t, m, g, r, o, w));
        } else null == this.data && t && (b = t.fi * v);
        const k = s.createElement("canvas");
        k.width = m, k.height = g;
        const $ = k.getContext("2d"), M = $.createImageData(m, g), A = M.data;
        let { r: L, g: E, b: z } = k8(this.fill) ?? {
            r: 0,
            g: 0,
            b: 0
        }, O = 255 * (this.fillOpacity ?? 1);
        for(let t = 0; t < v; ++t){
            const n = t << 2;
            if (x) {
                const e = i(x[t + b]);
                if (null == e) {
                    A[n + 3] = 0;
                    continue;
                }
                ({ r: L, g: E, b: z } = k8(e));
            }
            w && (O = 255 * w[t + b]), A[n + 0] = L, A[n + 1] = E, A[n + 2] = z, A[n + 3] = O;
        }
        return this.blur > 0 && y6(M, this.blur), $.putImageData(M, 0, 0), Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((t)=>t.append("image").attr("transform", `translate(${c},${u}) scale(${Math.sign(f - c)},${Math.sign(h - u)})`).attr("width", Math.abs(d)).attr("height", Math.abs(p)).attr("preserveAspectRatio", "none").call(wc, "image-rendering", this.imageRendering).call(vc, this).attr("xlink:href", k.toDataURL())).node();
    }
}
function wy(t, n, e) {
    arguments.length < 3 && (e = n, n = null);
    let { x: r, y: o, [t]: i, ...a } = e;
    return void 0 === r && void 0 === o && function(t) {
        if (!bi1(t)) return !1;
        for (const n of t)if (null != n) return "object" == typeof n && "0" in n && "1" in n;
    }(n) && (r = So, o = No, void 0 === i && (i = Co)), [
        n,
        {
            ...a,
            x: r,
            y: o,
            [t]: i
        }
    ];
}
function by() {
    const [t, n] = wy("fill", ...arguments);
    return new xy(t, null == t || void 0 !== n.fill || void 0 !== n.fillOpacity ? n : {
        ...n,
        fill: Ao
    });
}
function ky({ x1: t, y1: n, x2: e, y2: r }, o, { projection: i }) {
    const { width: a, height: l, marginTop: s, marginRight: c, marginBottom: u, marginLeft: f } = o;
    return [
        t && null == i ? t[0] : f,
        n && null == i ? n[0] : s,
        e && null == i ? e[0] : a - c,
        r && null == i ? r[0] : l - u
    ];
}
function $y({ x1: t, y1: n, x2: e, y2: r }, o, i, a) {
    const l = {};
    return t && (l.x1 = t), n && (l.y1 = n), e && (l.x2 = e), r && (l.y2 = r), ky(Ga(l, o), i, a);
}
function My(t, n = {}) {
    const { [t]: e } = n;
    if ("function" != typeof e) throw new Error(`invalid ${t}: not a function`);
    return na({
        ...n,
        [t]: void 0
    }, function(r, o, i, a, l, s) {
        const { x: c, y: u } = a;
        if (!c) throw new Error("missing scale: x");
        if (!u) throw new Error("missing scale: y");
        const [f, h, d, p] = $y(i, a, l, s), y = d - f, m = p - h, { pixelSize: g } = this, { width: v = Math.round(Math.abs(y) / g), height: x = Math.round(Math.abs(m) / g) } = n, w = new Array(v * x * (o ? o.length : 1)), b = y / v, k = m / x;
        let $ = 0;
        for (const t of o ?? [
            void 0
        ])for(let n = .5; n < x; ++n)for(let r = .5; r < v; ++r, ++$)w[$] = e(c.invert(f + r * b), u.invert(h + n * k), t);
        return {
            data: w,
            facets: o,
            channels: {
                [t]: {
                    value: w,
                    scale: "auto"
                }
            }
        };
    });
}
function Ay(t, n, e, r, o, i) {
    const a = new Array(n * e);
    for (const l of t)r[l] < 0 || r[l] >= n || o[l] < 0 || o[l] >= e || (a[Math.floor(o[l]) * n + Math.floor(r[l])] = i[l]);
    return a;
}
function Ly({ random: t = w15(42) } = {}) {
    return (n, e, r, o, i, a)=>{
        const { points: l, triangles: s, hull: c } = c13.from(n, (t)=>o[t], (t)=>i[t]), u = new a.constructor(e * r).fill(NaN), f = new Uint8Array(e * r), h = function(t, n) {
            return Ei1(t) || Mi1(t) ? Ny : function(t) {
                return (n, e, r, o, i, a, l, s)=>{
                    const c = t(l, s);
                    return c < e ? n : c < e + o ? r : i;
                };
            }(n);
        }(a, t);
        for(let t = 0; t < s.length; t += 3){
            const o = s[t], i = s[t + 1], c = s[t + 2], d = l[2 * o], p = l[2 * i], y = l[2 * c], m = l[2 * o + 1], g = l[2 * i + 1], v = l[2 * c + 1], x = Math.min(d, p, y), w = Math.max(d, p, y), b = Math.min(m, g, v), k = Math.max(m, g, v), $ = (g - v) * (d - y) + (m - v) * (y - p);
            if (!$) continue;
            const M = a[n[o]], A = a[n[i]], L = a[n[c]];
            for(let t = Math.floor(x); t < w; ++t)for(let n = Math.floor(b); n < k; ++n){
                if (t < 0 || t >= e || n < 0 || n >= r) continue;
                const o = t + .5, i = n + .5, a = Math.sign($), l = (g - v) * (o - y) + (i - v) * (y - p);
                if (l * a < 0) continue;
                const s = (v - m) * (o - y) + (i - v) * (d - y);
                if (s * a < 0) continue;
                const c = $ - (l + s);
                if (c * a < 0) continue;
                const x = t + e * n;
                u[x] = h(M, l / $, A, s / $, L, c / $, t, n), f[x] = 1;
            }
        }
        return function(t, n, e, r, o, i, a, l, s, c) {
            e = Float64Array.from(l, (t)=>e[s[t]]), r = Float64Array.from(l, (t)=>r[s[t]]), o = Array.from(l, (t)=>o[s[t]]);
            const u = e.length, f = Array.from({
                length: u
            }, (t, n)=>(function(t, n, e) {
                    const r = n.length, o = n.at(t - 2), i = e.at(t - 2), a = n.at(t - 1), l = e.at(t - 1), s = n[t], c = e[t], u = n.at(t + 1 - r), f = e.at(t + 1 - r), h = a - s, d = l - c, p = o - a, y = i - l, m = s - u, g = c - f, v = Math.hypot(h, d), x = Math.hypot(p, y), w = Math.hypot(m, g);
                    return (t, n)=>{
                        const e = t - a, r = n - l, o = t - s, i = n - c;
                        return zy(e, r, o, i) > -1e-6 && zy(e, r, h, d) * x - zy(e, r, p, y) * v > -1e-6 && zy(o, i, m, g) * v - zy(o, i, h, d) * w <= 0;
                    };
                })(n, e, r));
            let h = 0;
            for(let l = 0; l < a; ++l){
                const a = l + .5;
                for(let s = 0; s < i; ++s){
                    const d = s + i * l;
                    if (!n[d]) {
                        const n = s + .5;
                        for(let i = 0; i < u; ++i){
                            const p = (u + h + (i % 2 ? (i + 1) / 2 : -i / 2)) % u;
                            if (f[p](n, a)) {
                                const i = Ey(e.at(p - 1), r.at(p - 1), e[p], r[p], n, a);
                                t[d] = c(o.at(p - 1), i, o[p], 1 - i, o[p], 0, s, l), h = p;
                                break;
                            }
                        }
                    }
                }
            }
        }(u, f, o, i, a, e, r, c, n, h), u;
    };
}
function Ey(t, n, e, r, o, i) {
    const a = e - t, l = r - n, s = a * (e - o) + l * (r - i), c = a * (o - t) + l * (i - n);
    return s > 0 && c > 0 ? s / (s + c) : +(s > c);
}
function zy(t, n, e, r) {
    return t * r - e * n;
}
function Oy(t, n, e, r, o, i) {
    const a = new i.constructor(n * e), l = c13.from(t, (t)=>r[t], (t)=>o[t]);
    let s, c;
    for(let r = .5, o = 0; r < e; ++r){
        c = s;
        for(let e = .5; e < n; ++e, ++o)c = l.find(e, r, c), .5 === e && (s = c), a[o] = i[t[c]];
    }
    return a;
}
function Sy({ random: t = w15(42), minDistance: n = .5, maxSteps: e = 2 } = {}) {
    return (r, o, i, a, l, s)=>{
        const c = new s.constructor(o * i), u = c13.from(r, (t)=>a[t], (t)=>l[t]);
        let f, h, d;
        for(let p = .5, y = 0; p < i; ++p){
            h = f;
            for(let i = .5; i < o; ++i, ++y){
                let o, m = i, g = p;
                d = h = u.find(m, g, h), .5 === i && (f = h);
                let v = 0;
                for(; (o = Math.hypot(a[r[d]] - m, l[r[d]] - g)) > n && v < e;){
                    const n = 2 * t(i, p, v) * Math.PI;
                    m += Math.cos(n) * o, g += Math.sin(n) * o, d = u.find(m, g, d), ++v;
                }
                c[y] = s[r[d]];
            }
        }
        return c;
    };
}
function Ny(t, n, e, r, o, i) {
    return n * t + r * e + i * o;
}
const Cy = {
    ariaLabel: "contour",
    fill: "none",
    stroke: "currentColor",
    strokeMiterlimit: 1,
    pixelSize: 2
};
class Ty extends vy {
    constructor(t, { smooth: n = !0, value: e, ...r } = {}){
        const o = lc({}, r, Cy);
        if (void 0 === e) {
            for(const t in o)if (null != o[t].value) {
                if (void 0 !== e) throw new Error("ambiguous contour value");
                e = r[t], r[t] = "value";
            }
        }
        if (null != e) {
            const t = {
                transform: (t)=>t.map((t)=>t.value),
                label: hi1(e)
            };
            for(const n in o)"value" === r[n] && (r[n] = t);
        }
        if (null == t) {
            if (null == e) throw new Error("missing contour value");
            r = My("value", {
                value: e,
                ...r
            }), e = null;
        } else {
            let { interpolate: t } = r;
            void 0 === e && (e = Ao), void 0 === t && (r.interpolate = "nearest");
        }
        super(t, {
            value: {
                value: e,
                optional: !0
            }
        }, function({ thresholds: t, interval: n, ...e }) {
            return t = md(t, n, ot1), na(e, function(n, e, r, o, i, a) {
                const [l, s, c, u] = $y(r, o, i, a), f = c - l, h = u - s, { pixelSize: d, width: p = Math.round(Math.abs(f) / d), height: y = Math.round(Math.abs(h) / d) } = this, m = p / f, g = y / h, v = r.value.value, x = [];
                if (this.interpolate) {
                    const { x: t, y: n } = qs(r, o, a), i = Ho(t, (t)=>(t - l) * m, Float64Array), c = Ho(n, (t)=>(t - s) * g, Float64Array), u = [
                        r.x,
                        r.y,
                        r.value
                    ], f = [
                        i,
                        c,
                        v
                    ];
                    for (const t of e){
                        const n = this.filter(t, u, f);
                        x.push(this.interpolate(n, p, y, i, c, v));
                    }
                } else if (e) {
                    const t = p * y, n = e.length;
                    for(let e = 0; e < n; ++e)x.push(v.slice(e * t, e * t + t));
                } else x.push(v);
                if (this.blur > 0) for (const t of x)h4({
                    data: t,
                    width: p,
                    height: y
                }, this.blur);
                const w = function(t, n, e, r) {
                    if ("function" == typeof t?.range) return t.range(t.floor(e), r);
                    "function" == typeof t && (t = t(n, e, r));
                    if ("number" != typeof t) return Vo(t);
                    const o = $8(...rt1(e, r, t), t);
                    for(; o[o.length - 1] >= r;)o.pop();
                    for(; o[1] < e;)o.shift();
                    return o;
                }(t, v, ...function(t) {
                    return [
                        ut1(t, (t)=>ut1(t, Iy)),
                        ft1(t, (t)=>ft1(t, Iy))
                    ];
                }(x));
                if (null === w) throw new Error(`unsupported thresholds: ${t}`);
                const { contour: b } = g11().size([
                    p,
                    y
                ]).smooth(this.smooth), k = [], $ = [];
                for (const t of x)$.push(Nt1(k.length, k.push(...Ho(w, (n)=>b(t, n)))));
                for (const { coordinates: t } of k)for (const n of t)for (const t of n)for (const n of t)n[0] = n[0] / m + l, n[1] = n[1] / g + s;
                return {
                    data: k,
                    facets: $,
                    channels: Xa(this.contourChannels, k)
                };
            });
        }(r), Cy);
        const i = {
            geometry: {
                value: Ao
            }
        };
        for(const t in this.channels){
            const n = this.channels[t], { scale: e } = n;
            "x" !== e && "y" !== e && "value" !== t && (i[t] = n, delete this.channels[t]);
        }
        this.contourChannels = i, this.smooth = !!n;
    }
    filter(t, { x: n, y: e, value: r, ...o }, i) {
        return super.filter(t, o, i);
    }
    render(t, n, e, r, o) {
        const { geometry: i } = e, a = Vr1();
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((n)=>{
            n.selectAll().data(t).enter().append("path").call(vc, this).attr("d", (t)=>a(i[t])).call(uc, this, e);
        }).node();
    }
}
function Ry() {
    return new Ty(...wy("value", ...arguments));
}
function Iy(t) {
    return isFinite(t) ? t : NaN;
}
function Wy(t, n) {
    return Fy(jc, t, n);
}
function jy(t, n = {}) {
    return Fy(Bc, t, n);
}
function By(t, n = {}) {
    return Fy(Fc, t, n);
}
function Fy(t, n, e = {}) {
    const { x: r, y: o, maxRadius: i } = e, a = t({
        px: r,
        py: o,
        maxRadius: i
    }), l = [];
    null != r && l.push(vu(n, _y("x", {
        ...a,
        inset: -6
    }, e))), null != o && l.push(xu(n, _y("y", {
        ...a,
        inset: -6
    }, e))), null != r && l.push(Lu(n, Py("x", {
        ...a,
        dy: 9,
        frameAnchor: "bottom",
        lineAnchor: "top"
    }, e))), null != o && l.push(Lu(n, Py("y", {
        ...a,
        dx: -9,
        frameAnchor: "left",
        textAnchor: "end"
    }, e)));
    for (const t of l)t.ariaLabel = `crosshair ${t.ariaLabel}`;
    return Oc(...l);
}
function Dy(t, { channels: n, ...e }, { facet: r, facetAnchor: o, fx: i, fy: a, [t]: l, channels: s, transform: c, initializer: u }) {
    return {
        ...e,
        facet: r,
        facetAnchor: o,
        fx: i,
        fy: a,
        [t]: l,
        channels: {
            ...n,
            ...s
        },
        transform: c,
        initializer: qy(t, u)
    };
}
function qy(t, n) {
    return null == n ? n : function(e, r, { x: o, y: i, px: a, py: l, ...s }, ...c) {
        const { channels: { x: u, y: f, ...h } = {}, ...d } = n.call(this, e, r, {
            ...s,
            x: a,
            y: l
        }, ...c);
        return {
            channels: {
                ...h,
                ...u && {
                    px: u,
                    ..."x" === t && {
                        x: u
                    }
                },
                ...f && {
                    py: f,
                    ..."y" === t && {
                        y: f
                    }
                }
            },
            ...d
        };
    };
}
function _y(t, n, e) {
    const { color: r = "currentColor", opacity: o = .2, ruleStroke: i = r, ruleStrokeOpacity: a = o, ruleStrokeWidth: l } = e;
    return {
        ...Dy(t, n, e),
        stroke: i,
        strokeOpacity: a,
        strokeWidth: l
    };
}
function Py(t, n, e) {
    const { color: r = "currentColor", textFill: o = r, textFillOpacity: i, textStroke: a = "var(--plot-background)", textStrokeOpacity: l, textStrokeWidth: s = 5 } = e;
    return {
        ...Dy(t, n, Vy(t, e)),
        fill: o,
        fillOpacity: i,
        stroke: a,
        strokeOpacity: l,
        strokeWidth: s
    };
}
function Vy(t, n) {
    return na(n, (n, e, r)=>({
            channels: {
                text: {
                    value: ol(r, t)?.value
                }
            }
        }));
}
const Hy = {
    ariaLabel: "delaunay link",
    fill: "none",
    stroke: "currentColor",
    strokeMiterlimit: 1
}, Uy = {
    ariaLabel: "delaunay mesh",
    fill: null,
    stroke: "currentColor",
    strokeOpacity: .2
}, Yy = {
    ariaLabel: "hull",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeMiterlimit: 1
}, Xy = {
    ariaLabel: "voronoi",
    fill: "none",
    stroke: "currentColor",
    strokeMiterlimit: 1
}, Gy = {
    ariaLabel: "voronoi mesh",
    fill: null,
    stroke: "currentColor",
    strokeOpacity: .2
};
class Zy extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, z: o, curve: i, tension: a } = n;
        super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y: {
                value: r,
                scale: "y",
                optional: !0
            },
            z: {
                value: o,
                optional: !0
            }
        }, n, Hy), this.curve = rd(i, a), Vc(this, n);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, z: c } = e, { curve: u } = this, [f, h] = Ec(this, r), d = l ? (t)=>l[t] : To(f), p = s ? (t)=>s[t] : To(h), y = this;
        function m(t) {
            let n = -1;
            const r = [], i = {};
            for(const t in e)i[t] = [];
            const a = [], l = [], s = [], c = [];
            function f(o, u) {
                o = t[o], u = t[u], r.push(++n), a[n] = d(o), s[n] = p(o), l[n] = d(u), c[n] = p(u);
                for(const t in e)i[t].push(e[t][u]);
            }
            const { halfedges: h, hull: m, triangles: g } = c13.from(t, d, p);
            for(let t = 0; t < h.length; ++t){
                const n = h[t];
                n > t && f(g[t], g[n]);
            }
            for(let t = 0; t < m.length; ++t)f(m[t], m[(t + 1) % m.length]);
            ht2(this).selectAll().data(r).enter().append("path").call(vc, y).attr("d", (t)=>{
                const n = $16(), e = u(n);
                return e.lineStart(), e.point(a[t], s[t]), e.point(l[t], c[t]), e.lineEnd(), n;
            }).call(uc, y, i).call(Kc, y, i, o);
        }
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i,
            y: s && a
        }).call(c ? (n)=>n.selectAll().data(q7(t, (t)=>c[t]).values()).enter().append("g").each(m) : (n)=>n.datum(t).each(m)).node();
    }
}
class Jy extends zc {
    constructor(t, n = {}, e, r = ({ z: t })=>t){
        const { x: o, y: i } = n;
        super(t, {
            x: {
                value: o,
                scale: "x",
                optional: !0
            },
            y: {
                value: i,
                scale: "y",
                optional: !0
            },
            z: {
                value: r(n),
                optional: !0
            }
        }, n, e);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, z: c } = e, [u, f] = Ec(this, r), h = l ? (t)=>l[t] : To(u), d = s ? (t)=>s[t] : To(f), p = this;
        function y(t) {
            const n = c13.from(t, h, d);
            ht2(this).append("path").datum(t[0]).call(vc, p).attr("d", p._render(n, r)).call(uc, p, e);
        }
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i,
            y: s && a
        }).call(c ? (n)=>n.selectAll().data(q7(t, (t)=>c[t]).values()).enter().append("g").each(y) : (n)=>n.datum(t).each(y)).node();
    }
}
class Ky extends Jy {
    constructor(t, n = {}){
        super(t, n, Uy), this.fill = "none";
    }
    _render(t) {
        return t.render();
    }
}
class Qy extends Jy {
    constructor(t, n = {}){
        super(t, n, Yy, ei1);
    }
    _render(t) {
        return t.renderHull();
    }
}
class tm extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, z: o } = n;
        super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y: {
                value: r,
                scale: "y",
                optional: !0
            },
            z: {
                value: o,
                optional: !0
            }
        }, na(n, function(t, n, e, r, o, i) {
            let { x: a, y: l, z: s } = e;
            ({ x: a, y: l } = qs(e, r, i)), s = s?.value;
            const c = new Array((a ?? l).length).fill(null), [u, f] = Ec(this, o), h = a ? (t)=>a[t] : To(u), d = l ? (t)=>l[t] : To(f);
            for (let t of n){
                a && (t = t.filter((t)=>Tr2(h(t)))), l && (t = t.filter((t)=>Tr2(d(t))));
                for (const [, n] of $a(t, s)){
                    const t = em(c13.from(n, h, d), o);
                    for(let e = 0, r = n.length; e < r; ++e)c[n[e]] = t.renderCell(e);
                }
            }
            return {
                data: t,
                facets: n,
                channels: {
                    cells: {
                        value: c
                    }
                }
            };
        }), Xy);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, cells: c } = e;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i,
            y: s && a
        }).call((n)=>{
            n.selectAll().data(t).enter().append("path").call(vc, this).attr("d", (t)=>c[t]).call(uc, this, e);
        }).node();
    }
}
class nm extends Jy {
    constructor(t, n){
        super(t, n, Gy), this.fill = "none";
    }
    _render(t, n) {
        return em(t, n).render();
    }
}
function em(t, n) {
    const { width: e, height: r, marginTop: o, marginRight: i, marginBottom: a, marginLeft: l } = n;
    return t.voronoi([
        l,
        o,
        e - i,
        r - a
    ]);
}
function rm(t, n, { x: e, y: r, ...o } = {}) {
    return [e, r] = ni1(e, r), new t(n, {
        ...o,
        x: e,
        y: r
    });
}
function om(t, n) {
    return rm(Zy, t, n);
}
function im(t, n) {
    return rm(Ky, t, n);
}
function am(t, n) {
    return rm(Qy, t, n);
}
function lm(t, { x: n, y: e, initializer: r, ...o } = {}) {
    return rm(tm, t, {
        ...ta({
            ...o,
            x: n,
            y: e
        }, Hf),
        initializer: r
    });
}
function sm(t, n) {
    return rm(nm, t, n);
}
const cm = {
    ariaLabel: "density",
    fill: "none",
    stroke: "currentColor",
    strokeMiterlimit: 1
};
class um extends zc {
    constructor(t, { x: n, y: e, z: r, weight: o, fill: i, stroke: a, ...l } = {}){
        const s = dm(i) && (i = "currentColor", !0), c = dm(a) && (a = "currentColor", !0);
        super(t, {
            x: {
                value: n,
                scale: "x",
                optional: !0
            },
            y: {
                value: e,
                scale: "y",
                optional: !0
            },
            z: {
                value: ei1({
                    z: r,
                    fill: i,
                    stroke: a
                }),
                optional: !0
            },
            weight: {
                value: o,
                optional: !0
            }
        }, function(t, n, e) {
            const r = 100;
            let { bandwidth: o, thresholds: i } = t;
            return o = void 0 === o ? 20 : +o, i = void 0 === i ? 20 : "function" == typeof i?.[Symbol.iterator] ? Io(i) : +i, na(t, function(t, a, l, s, c, u) {
                const f = l.weight ? Io(l.weight.value) : null, h = l.z?.value, { z: d } = this, [p, y] = Ec(this, c), { width: m, height: g } = c, { x: v, y: x } = qs(l, s, u), w = Object.fromEntries(Object.entries(l).filter(([t])=>!hm.has(t)).map(([t, n])=>[
                        t,
                        {
                            ...n,
                            value: []
                        }
                    ])), b = n && [], k = e && [], $ = N10().x(v ? (t)=>v[t] : p).y(x ? (t)=>x[t] : y).weight(f ? (t)=>f[t] : 1).size([
                    m,
                    g
                ]).bandwidth(o), M = [];
                for (const t of a){
                    const n = [];
                    M.push(n);
                    for (const e of h ? hc(t, h, d) : [
                        t
                    ]){
                        const t = $.contours(e);
                        n.push([
                            e,
                            t
                        ]);
                    }
                }
                let A = i;
                if (!(A instanceof fo)) {
                    let t = 0;
                    for (const n of M)for (const [, e] of n){
                        const n = e.max;
                        n > t && (t = n);
                    }
                    A = Float64Array.from({
                        length: i - 1
                    }, (n, e)=>t * r * (e + 1) / i);
                }
                const L = [], E = [];
                for (const t of M){
                    const n = [];
                    L.push(n);
                    for (const [e, o] of t)for (const t of A){
                        n.push(E.length), E.push(o(t / 100)), b && b.push(t), k && k.push(t);
                        for(const t in w)w[t].value.push(l[t].value[e[0]]);
                    }
                }
                return b && b.push(0), k && k.push(0), {
                    data: t,
                    facets: L,
                    channels: {
                        ...w,
                        ...b && {
                            fill: {
                                value: b,
                                scale: "color"
                            }
                        },
                        ...k && {
                            stroke: {
                                value: k,
                                scale: "color"
                            }
                        },
                        contours: {
                            value: E
                        }
                    }
                };
            });
        }({
            ...l,
            fill: i,
            stroke: a
        }, s, c), cm), s && (this.fill = void 0), c && (this.stroke = void 0), this.z = r;
    }
    filter(t) {
        return t;
    }
    render(t, n, e, r, o) {
        const { contours: i } = e, a = Vr1();
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {}).call((n)=>n.selectAll().data(t).enter().append("path").call(vc, this).call(uc, this, e).attr("d", (t)=>a(i[t]))).node();
    }
}
function fm(t, { x: n, y: e, ...r } = {}) {
    return [n, e] = ni1(n, e), new um(t, {
        ...r,
        x: n,
        y: e
    });
}
const hm = new Set([
    "x",
    "y",
    "z",
    "weight"
]);
function dm(t) {
    return /^density$/i.test(t);
}
function pm(t, n) {
    return mm("x", t, n);
}
function ym(t, n) {
    return mm("y", t, n);
}
function mm(t, n, { x1: e, x2: r, y1: o, y2: i, x: a = void 0 === e && void 0 === r ? "y" === t ? Mo : Ao : void 0, y: l = void 0 === o && void 0 === i ? "x" === t ? Mo : Ao : void 0, fill: s, positiveFill: c = "#3ca951", negativeFill: u = "#4269d0", fillOpacity: f = 1, positiveFillOpacity: h = f, negativeFillOpacity: d = f, stroke: p, strokeOpacity: y, z: m = Fo(p)[0], clip: g, tip: v, render: x, ...w } = {}) {
    return [e, r] = gm(a, e, r), [o, i] = gm(l, o, i), e === r && o === i && ("y" === t ? o = vm(0) : e = vm(0)), { tip: v } = Cc({
        tip: v
    }, "y" === t ? "x" : "y"), Oc(Ci1(c) ? null : Object.assign(Rd(n, {
        x1: e,
        x2: r,
        y1: o,
        y2: i,
        z: m,
        fill: c,
        fillOpacity: h,
        render: Sc(x, xm(t, !0)),
        clip: g,
        ...w
    }), {
        ariaLabel: "positive difference"
    }), Ci1(u) ? null : Object.assign(Rd(n, {
        x1: e,
        x2: r,
        y1: o,
        y2: i,
        z: m,
        fill: u,
        fillOpacity: d,
        render: Sc(x, xm(t, !1)),
        clip: g,
        ...w
    }), {
        ariaLabel: "negative difference"
    }), dp(n, {
        x: r,
        y: i,
        z: m,
        stroke: p,
        strokeOpacity: y,
        tip: v,
        clip: !0,
        ...w
    }));
}
function gm(t, n, e) {
    return void 0 === n && void 0 === e ? n = e = vm(t) : void 0 === n ? (e = vm(e), n = void 0 === t ? e : vm(t)) : void 0 === e ? (n = vm(n), e = void 0 === t ? n : vm(t)) : (n = vm(n), e = vm(e)), [
        n,
        e
    ];
}
function vm(t) {
    let n;
    const { value: e, label: r = hi1(e) } = wi1(t);
    return {
        transform: (t)=>n || (n = vo(t, e)),
        label: r
    };
}
function xm(t, n) {
    const e = "x" === t ? "y" : "x", r = `${e}1`, o = `${e}2`, i = `${t}1`, a = `${t}2`;
    return (e, l, s, c, u, f)=>{
        const { [r]: h, [o]: d } = s, p = new Float32Array(h.length), y = new Float32Array(d.length), m = c["y" === t ? "height" : "width"];
        (n === Jl(l[t]) < 0 ? p : y).fill(m);
        const g = f(e, l, {
            ...s,
            [o]: h,
            [a]: y
        }, c, u), v = f(e, l, {
            ...s,
            [r]: d,
            [i]: p
        }, c, u), x = g.querySelector("g") ?? g, w = v.querySelector("g") ?? v;
        for(let t = 0; x.firstChild; t += 2){
            const n = ac(), e = Vs("svg:clipPath", u).attr("id", n).node();
            e.appendChild(x.firstChild), w.childNodes[t].setAttribute("clip-path", `url(#${n})`), w.insertBefore(e, w.childNodes[t]);
        }
        return v;
    };
}
function wm({ geometry: t = Ao, ...n } = {}) {
    const e = Us((n)=>vo(n, t));
    return na({
        ...n,
        x: null,
        y: null,
        geometry: {
            transform: e
        }
    }, (t, n, r, o, i, { projection: a })=>{
        const l = e(t), s = l.length, c = new Float64Array(s), u = new Float64Array(s), f = Vr1(a);
        for(let t = 0; t < s; ++t)[c[t], u[t]] = f.centroid(l[t]);
        return {
            data: t,
            facets: n,
            channels: {
                x: {
                    value: c,
                    scale: null == a ? "x" : null,
                    source: null
                },
                y: {
                    value: u,
                    scale: null == a ? "y" : null,
                    source: null
                }
            }
        };
    });
}
function bm({ geometry: t = Ao, ...n } = {}) {
    const e = Us((n)=>vo(n, t)), r = Us((t)=>vo(e(t), Kn));
    return {
        ...n,
        x: {
            transform: (t)=>Float64Array.from(r(t), ([t])=>t)
        },
        y: {
            transform: (t)=>Float64Array.from(r(t), ([, t])=>t)
        },
        geometry: {
            transform: e
        }
    };
}
const km = {
    ariaLabel: "geo",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: 1
};
class $m extends zc {
    constructor(t, n = {}){
        const [e, r] = Do(n.r, 3);
        super(t, {
            x: {
                value: n.tip ? n.x : null,
                scale: "x",
                optional: !0
            },
            y: {
                value: n.tip ? n.y : null,
                scale: "y",
                optional: !0
            },
            r: {
                value: e,
                scale: "r",
                filter: Br2,
                optional: !0
            },
            geometry: {
                value: n.geometry,
                scale: "projection"
            }
        }, op(n), km), this.r = r;
    }
    render(t, n, e, r, o) {
        const { geometry: i, r: a } = e, l = Vr1(o.projection ?? function({ x: t, y: n }) {
            if (t || n) return t ??= (t)=>t, n ??= (t)=>t, ni({
                point (e, r) {
                    this.stream.point(t(e), n(r));
                }
            });
        }(n)), { r: s } = this;
        return Fr2(s) ? t = [] : void 0 !== s && l.pointRadius(s), Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((n)=>{
            n.selectAll().data(t).enter().append("path").call(vc, this).attr("d", a ? (t)=>l.pointRadius(a[t])(i[t]) : (t)=>l(i[t])).call(uc, this, e);
        }).node();
    }
}
function Mm(t, n = {}) {
    return n.tip && void 0 === n.x && void 0 === n.y ? n = wm(n) : void 0 === n.geometry && (n = {
        ...n,
        geometry: Ao
    }), new $m(t, n);
}
function Am({ strokeWidth: t = 1.5, ...n } = {}) {
    return Mm({
        type: "Sphere"
    }, {
        strokeWidth: t,
        ...n
    });
}
function Lm({ strokeOpacity: t = .1, ...n } = {}) {
    return Mm(Zt1(), {
        strokeOpacity: t,
        ...n
    });
}
const Em = .5;
function zm(t = {
    fill: "count"
}, { binWidth: n, ...e } = {}) {
    const { z: r } = e;
    return n = void 0 === n ? 20 : Oo(n), xa(t = La(t, e), "fill") && (e.channels = {
        ...e.channels,
        fill: {
            value: []
        }
    }), void 0 === e.symbol && (e.symbol = "hexagon"), void 0 !== e.r || xa(t, "r") || (e.r = n / 2), na(e, (e, o, i, a, l, s)=>{
        let { x: c, y: u, z: f, fill: h, stroke: d, symbol: p } = i;
        if (void 0 === c) throw new Error("missing channel: x");
        if (void 0 === u) throw new Error("missing channel: y");
        ({ x: c, y: u } = qs(i, a, s)), f = f ? f.value : vo(e, r), h = h?.value, d = d?.value, p = p?.value;
        const y = Na(t, {
            z: f,
            fill: h,
            stroke: d,
            symbol: p
        }), m = f && [], g = h && [], v = d && [], x = p && [], w = [], b = [], k = [];
        let $ = -1;
        for (const n of t)n.initialize(e);
        for (const r of o){
            const o = [];
            for (const n of t)n.scope("facet", r);
            for (const [i, a] of $a(r, y))for (const { index: r, extent: l } of Om(e, a, c, u, n)){
                o.push(++$), b.push(l.x), k.push(l.y), f && m.push(y === f ? i : f[r[0]]), h && g.push(y === h ? i : h[r[0]]), d && v.push(y === d ? i : d[r[0]]), p && x.push(y === p ? i : p[r[0]]);
                for (const n of t)n.reduce(r, l);
            }
            w.push(o);
        }
        const M = i.x.scale, A = i.y.scale;
        return {
            data: e,
            facets: w,
            channels: {
                x: {
                    value: b,
                    source: a[M] ? {
                        value: Ho(b, a[M].invert),
                        scale: M
                    } : null
                },
                y: {
                    value: k,
                    source: a[A] ? {
                        value: Ho(k, a[A].invert),
                        scale: A
                    } : null
                },
                ...f && {
                    z: {
                        value: m
                    }
                },
                ...h && {
                    fill: {
                        value: g,
                        scale: "auto"
                    }
                },
                ...d && {
                    stroke: {
                        value: v,
                        scale: "auto"
                    }
                },
                ...p && {
                    symbol: {
                        value: x,
                        scale: "auto"
                    }
                },
                ...Object.fromEntries(t.map(({ name: t, output: e })=>[
                        t,
                        {
                            scale: "auto",
                            label: e.label,
                            radius: "r" === t ? n / 2 : void 0,
                            value: e.transform()
                        }
                    ]))
            }
        };
    });
}
function Om(t, n, e, r, o) {
    const i = o * (1.5 / Xi), a = new Map;
    for (const l of n){
        let n = e[l], s = r[l];
        if (isNaN(n) || isNaN(s)) continue;
        let c = Math.round(s = (s - 0) / i), u = Math.round(n = (n - Em) / o - (1 & c) / 2), f = s - c;
        if (3 * Math.abs(f) > 1) {
            let t = n - u, e = u + (n < u ? -1 : 1) / 2, r = c + (s < c ? -1 : 1), o = n - e, i = s - r;
            t * t + f * f > o * o + i * i && (u = e + (1 & c ? 1 : -1) / 2, c = r);
        }
        const h = `${u},${c}`;
        let d = a.get(h);
        void 0 === d && (d = {
            index: [],
            extent: {
                data: t,
                x: (u + (1 & c) / 2) * o + Em,
                y: c * i + 0
            }
        }, a.set(h, d)), d.index.push(l);
    }
    return a.values();
}
const Sm = {
    ariaLabel: "hexgrid",
    fill: "none",
    stroke: "currentColor",
    strokeOpacity: .1
};
function Nm(t) {
    return new Cm(t);
}
class Cm extends zc {
    constructor({ binWidth: t = 20, clip: n = !0, ...e } = {}){
        super(ko, void 0, {
            clip: n,
            ...e
        }, Sm), this.binWidth = Oo(t);
    }
    render(t, n, e, r, o) {
        const { binWidth: i } = this, { marginTop: a, marginRight: l, marginBottom: s, marginLeft: c, width: u, height: f } = r, h = c - .5, d = u - l - .5, p = a - 0, y = f - s - 0, m = i / 2, g = m * Gi1, v = g / 2, x = 2 * m, w = 1.5 * g, b = Math.floor(h / x), k = Math.ceil(d / x), $ = Math.floor((p + v) / w), M = Math.ceil((y - v) / w) + 1, A = `m0,${Tm(-g)}l${Tm(m)},${Tm(v)}v${Tm(g)}l${Tm(-m)},${Tm(v)}`;
        let L = A;
        for(let t = $; t < M; ++t)for(let n = b; n < k; ++n)L += `M${Tm(n * x + (1 & t) * m)},${Tm(t * w)}${A}`;
        return Vs("svg:g", o).datum(0).call(gc, this, r, o).call(bc, this, {}, rc + .5, rc + 0).call((t)=>t.append("path").call(vc, this).call(uc, this, e).attr("d", L)).node();
    }
}
function Tm(t) {
    return Math.round(1e3 * t) / 1e3;
}
const Rm = {
    ariaLabel: "image",
    fill: null,
    stroke: null
};
class Im extends zc {
    constructor(t, n = {}){
        let { x: e, y: r, r: o, width: i, height: a, rotate: l, src: s, preserveAspectRatio: c, crossOrigin: u, frameAnchor: f, imageRendering: h } = n;
        null == o && (o = void 0), void 0 === o && void 0 === i && void 0 === a ? i = a = 16 : void 0 === i && void 0 !== a ? i = a : void 0 === a && void 0 !== i && (a = i);
        const [d, p] = "string" == typeof (y = s) && (function(t) {
            return /^\.*\//.test(t);
        }(y) || function(t) {
            return /^(blob|data|file|http|https):/i.test(t);
        }(y)) ? [
            void 0,
            y
        ] : [
            y,
            void 0
        ];
        var y;
        const [m, g] = Do(o), [v, x] = Do(i, void 0 !== g ? 2 * g : void 0), [w, b] = Do(a, void 0 !== g ? 2 * g : void 0), [k, $] = Do(l, 0);
        super(t, {
            x: {
                value: e,
                scale: "x",
                optional: !0
            },
            y: {
                value: r,
                scale: "y",
                optional: !0
            },
            r: {
                value: m,
                scale: "r",
                filter: Br2,
                optional: !0
            },
            width: {
                value: v,
                filter: Br2,
                optional: !0
            },
            height: {
                value: w,
                filter: Br2,
                optional: !0
            },
            rotate: {
                value: k,
                optional: !0
            },
            src: {
                value: d,
                optional: !0
            }
        }, op(n), Rm), this.src = p, this.width = x, this.rotate = $, this.height = b, this.r = g, this.preserveAspectRatio = kc(c, "xMidYMid"), this.crossOrigin = zo(u), this.frameAnchor = Ii1(f), this.imageRendering = kc(h, "auto");
    }
    render(t, n, e, r, o) {
        const { x: i, y: a } = n, { x: l, y: s, width: c, height: u, r: f, rotate: h, src: d } = e, { r: p, width: y, height: m, rotate: g } = this, [v, x] = Ec(this, r);
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, {
            x: l && i,
            y: s && a
        }).call((n)=>n.selectAll().data(t).enter().append("image").call(vc, this).attr("x", Wm(l, c, f, v, y, p)).attr("y", Wm(s, u, f, x, m, p)).attr("width", c ? (t)=>c[t] : void 0 !== y ? y : f ? (t)=>2 * f[t] : 2 * p).attr("height", u ? (t)=>u[t] : void 0 !== m ? m : f ? (t)=>2 * f[t] : 2 * p).attr("transform", h ? (t)=>`rotate(${h[t]})` : g ? `rotate(${g})` : null).attr("transform-origin", h || g ? bu`${l ? (t)=>l[t] : v}px ${s ? (t)=>s[t] : x}px` : null).call(wc, "href", d ? (t)=>d[t] : this.src).call(wc, "preserveAspectRatio", this.preserveAspectRatio).call(wc, "crossorigin", this.crossOrigin).call(wc, "image-rendering", this.imageRendering).call(wc, "clip-path", f ? (t)=>`circle(${f[t]}px)` : void 0 !== p ? `circle(${p}px)` : null).call(uc, this, e)).node();
    }
}
function Wm(t, n, e, r, o, i) {
    return n && t ? (e)=>t[e] - n[e] / 2 : n ? (t)=>r - n[t] / 2 : t && void 0 !== o ? (n)=>t[n] - o / 2 : void 0 !== o ? r - o / 2 : e && t ? (n)=>t[n] - e[n] : e ? (t)=>r - e[t] : t ? (n)=>t[n] - i : r - i;
}
function jm(t, { x: n, y: e, ...r } = {}) {
    return void 0 === r.frameAnchor && ([n, e] = ni1(n, e)), new Im(t, {
        ...r,
        x: n,
        y: e
    });
}
function Bm(t, n, e) {
    var r = 0 === t || 1 === t ? 0 : Math.exp(Dm(n + e) - Dm(n) - Dm(e) + n * Math.log(t) + e * Math.log(1 - t));
    return !(t < 0 || t > 1) && (t < (n + 1) / (n + e + 2) ? r * Fm(t, n, e) / n : 1 - r * Fm(1 - t, e, n) / e);
}
function Fm(t, n, e) {
    var r, o, i, a, l = 1e-30, s = 1, c = n + e, u = n + 1, f = n - 1, h = 1, d = 1 - c * t / u;
    for(Math.abs(d) < l && (d = l), a = d = 1 / d; s <= 100 && (d = 1 + (o = s * (e - s) * t / ((f + (r = 2 * s)) * (n + r))) * d, Math.abs(d) < l && (d = l), h = 1 + o / h, Math.abs(h) < l && (h = l), a *= (d = 1 / d) * h, d = 1 + (o = -(n + s) * (c + s) * t / ((n + r) * (u + r))) * d, Math.abs(d) < l && (d = l), h = 1 + o / h, Math.abs(h) < l && (h = l), a *= i = (d = 1 / d) * h, !(Math.abs(i - 1) < 3e-7)); s++);
    return a;
}
function Dm(t) {
    var n, e, r, o = 0, i = [
        76.18009172947146,
        -86.5053203294167,
        24.01409824083091,
        -1.231739572450155,
        .001208650973866179,
        -5395239384953e-18
    ], a = 1.000000000190015;
    for(r = (e = n = t) + 5.5, r -= (n + .5) * Math.log(r); o < 6; o++)a += i[o] / ++e;
    return Math.log(2.506628274631 * a / n) - r;
}
function qm(t, n) {
    var e = function(t, n, e) {
        var r, o, i, a, l, s, c, u, f, h, d = n - 1, p = e - 1, y = 0;
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        for(n >= 1 && e >= 1 ? (i = t < .5 ? t : 1 - t, s = (2.30753 + .27061 * (a = Math.sqrt(-2 * Math.log(i)))) / (1 + a * (.99229 + .04481 * a)) - a, t < .5 && (s = -s), c = (s * s - 3) / 6, u = 2 / (1 / (2 * n - 1) + 1 / (2 * e - 1)), f = s * Math.sqrt(c + u) / u - (1 / (2 * e - 1) - 1 / (2 * n - 1)) * (c + 5 / 6 - 2 / (3 * u)), s = n / (n + e * Math.exp(2 * f))) : (r = Math.log(n / (n + e)), o = Math.log(e / (n + e)), s = t < (a = Math.exp(n * r) / n) / (f = a + (l = Math.exp(e * o) / e)) ? Math.pow(n * f * t, 1 / n) : 1 - Math.pow(e * f * (1 - t), 1 / e)), h = -Dm(n) - Dm(e) + Dm(n + e); y < 10; y++){
            if (0 === s || 1 === s) return s;
            if ((s -= a = (l = (Bm(s, n, e) - t) / (a = Math.exp(d * Math.log(s) + p * Math.log(1 - s) + h))) / (1 - .5 * Math.min(1, l * (d / s - p / (1 - s))))) <= 0 && (s = .5 * (s + a)), s >= 1 && (s = .5 * (s + a + 1)), Math.abs(a) < 1e-8 * s && y > 0) break;
        }
        return s;
    }(2 * Math.min(t, 1 - t), .5 * n, .5);
    return e = Math.sqrt(n * (1 - e) / e), t > .5 ? e : -e;
}
const _m = {
    ariaLabel: "linear-regression",
    fill: "currentColor",
    fillOpacity: .1,
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: 1
};
class Pm extends zc {
    constructor(t, n = {}){
        const { x: e, y: r, z: o, ci: i = .95, precision: a = 4 } = n;
        if (super(t, {
            x: {
                value: e,
                scale: "x"
            },
            y: {
                value: r,
                scale: "y"
            },
            z: {
                value: ei1(n),
                optional: !0
            }
        }, n, _m), this.z = o, this.ci = +i, this.precision = +a, !(0 <= this.ci && this.ci < 1)) throw new Error(`invalid ci; not in [0, 1): ${i}`);
        if (!(this.precision > 0)) throw new Error(`invalid precision: ${a}`);
    }
    render(t, n, e, r, o) {
        const { x: i, y: a, z: l } = e, { ci: s } = this;
        return Vs("svg:g", o).call(gc, this, r, o).call(bc, this, n).call((n)=>n.selectAll().data(l ? hc(t, l, this.z) : [
                t
            ]).enter().call((t)=>t.append("path").attr("fill", "none").call(vc, this).call(fc, this, {
                    ...e,
                    fill: null,
                    fillOpacity: null
                }).attr("d", (t)=>this._renderLine(t, i, a)).call(s && !Ti1(this.fill) ? (t)=>t.select(Vm).attr("stroke", "none").call(vc, this).call(fc, this, {
                        ...e,
                        stroke: null,
                        strokeOpacity: null,
                        strokeWidth: null
                    }).attr("d", (t)=>this._renderBand(t, i, a)) : ()=>{}))).node();
    }
}
function Vm() {
    return this.parentNode.insertBefore(this.ownerDocument.createElementNS(n5.svg, "path"), this);
}
class Hm extends Pm {
    constructor(t, n){
        super(t, n);
    }
    _renderBand(t, n, e) {
        const { ci: r, precision: o } = this, [i, a] = T4(t, (t)=>e[t]), l = Gm(t, e, n), s = Zm(t, e, n, (1 - r) / 2, l);
        return M19().y((t)=>t).x0((t)=>s(t, -1)).x1((t)=>s(t, 1))(Nt1(i, a - o / 2, o).concat(a));
    }
    _renderLine(t, n, e) {
        const [r, o] = T4(t, (t)=>e[t]), i = Gm(t, e, n);
        return `M${i(r)},${r}L${i(o)},${o}`;
    }
}
class Um extends Pm {
    constructor(t, n){
        super(t, n);
    }
    _renderBand(t, n, e) {
        const { ci: r, precision: o } = this, [i, a] = T4(t, (t)=>n[t]), l = Gm(t, n, e), s = Zm(t, n, e, (1 - r) / 2, l);
        return M19().x((t)=>t).y0((t)=>s(t, -1)).y1((t)=>s(t, 1))(Nt1(i, a - o / 2, o).concat(a));
    }
    _renderLine(t, n, e) {
        const [r, o] = T4(t, (t)=>n[t]), i = Gm(t, n, e);
        return `M${r},${i(r)}L${o},${i(o)}`;
    }
}
function Ym(t, { y: n = Mo, x: e = Ao, stroke: r, fill: o = Ci1(r) ? "currentColor" : r, ...i } = {}) {
    return new Hm(t, fd({
        ...i,
        x: e,
        y: n,
        fill: o,
        stroke: r
    }));
}
function Xm(t, { x: n = Mo, y: e = Ao, stroke: r, fill: o = Ci1(r) ? "currentColor" : r, ...i } = {}) {
    return new Um(t, ud({
        ...i,
        x: n,
        y: e,
        fill: o,
        stroke: r
    }));
}
function Gm(t, n, e) {
    let r = 0, o = 0, i = 0, a = 0;
    for (const l of t){
        const t = n[l], s = e[l];
        r += t, o += s, i += t * s, a += t * t;
    }
    const l = t.length, s = (l * i - r * o) / (l * a - r * r), c = (o - s * r) / l;
    return (t)=>s * t + c;
}
function Zm(t, n, e, r, o) {
    const i = jt1(t, (t)=>n[t]) / t.length;
    let a = 0, l = 0;
    for (const r of t)a += (n[r] - i) ** 2, l += (e[r] - o(n[r])) ** 2;
    const s = Math.sqrt(l / (t.length - 2)), c = qm(r, t.length - 2);
    return (n, e)=>{
        const r = o(n), l = s * Math.sqrt(1 / t.length + (n - i) ** 2 / a);
        return r + e * c * l;
    };
}
function Jm({ path: t = Ao, delimiter: n, frameAnchor: e, treeLayout: r = nn1, treeSort: o, treeSeparation: i, treeAnchor: a, treeFilter: l, ...s } = {}) {
    a = Qm(a), o = eg(o), null != l && (l = sg(l)), void 0 === e && (e = a.frameAnchor);
    const c = og(n), u = bg(s, sg), [f, h] = ui1(), [d, p] = ui1();
    return {
        x: f,
        y: d,
        frameAnchor: e,
        ...ta(s, (n, e)=>{
            const s = c(vo(n, t)), f = h([]), d = p([]);
            let y = -1;
            const m = [], g = [], v = K13().path((t)=>s[t]), x = po(n) ? (t)=>t.data = n[t.data] : (t)=>t.data = n.get(t.data), w = r();
            w.nodeSize && w.nodeSize([
                1,
                1
            ]), w.separation && void 0 !== i && w.separation(i ?? Lo);
            for (const t of u)t[wg] = t[vg]([]);
            for (const t of e){
                const n = [], e = v(t.filter((t)=>null != s[t])).each(x);
                null != o && e.sort(o), w(e);
                for (const t of e.descendants())if (null == l || l(t)) {
                    n.push(++y), m[y] = t.data, a.position(t, y, f, d);
                    for (const n of u)n[wg][y] = n[xg](t);
                }
                g.push(n);
            }
            return {
                data: m,
                facets: g
            };
        }),
        ...Object.fromEntries(u)
    };
}
function Km({ path: t = Ao, delimiter: n, curve: e = "bump-x", stroke: r = "#555", strokeWidth: o = 1.5, strokeOpacity: i = .5, treeLayout: a = nn1, treeSort: l, treeSeparation: s, treeAnchor: c, treeFilter: u, ...f } = {}) {
    c = Qm(c), l = eg(l), null != u && (u = cg(u)), f = {
        curve: e,
        stroke: r,
        strokeWidth: o,
        strokeOpacity: i,
        ...f
    };
    const h = og(n), d = bg(f, cg), [p, y] = ui1(), [m, g] = ui1(), [v, x] = ui1(), [w, b] = ui1();
    return {
        x1: p,
        x2: m,
        y1: v,
        y2: w,
        ...ta(f, (n, e)=>{
            const r = h(vo(n, t)), o = y([]), i = g([]), f = x([]), p = b([]);
            let m = -1;
            const v = [], w = [], k = K13().path((t)=>r[t]), $ = a();
            $.nodeSize && $.nodeSize([
                1,
                1
            ]), $.separation && void 0 !== s && $.separation(s ?? Lo);
            for (const t of d)t[wg] = t[vg]([]);
            for (const t of e){
                const e = [], a = k(t.filter((t)=>null != r[t])).each((t)=>t.data = n[t.data]);
                null != l && a.sort(l), $(a);
                for (const { source: t, target: n } of a.links())if (null == u || u(n, t)) {
                    e.push(++m), v[m] = n.data, c.position(t, m, o, f), c.position(n, m, i, p);
                    for (const e of d)e[wg][m] = e[xg](n, t);
                }
                w.push(e);
            }
            return {
                data: v,
                facets: w
            };
        }),
        ...Object.fromEntries(d)
    };
}
function Qm(t = "left") {
    switch(`${t}`.trim().toLowerCase()){
        case "left":
            return tg;
        case "right":
            return ng;
    }
    throw new Error(`invalid tree anchor: ${t}`);
}
const tg = {
    frameAnchor: "left",
    dx: 6,
    position ({ x: t, y: n }, e, r, o) {
        r[e] = n, o[e] = -t;
    }
}, ng = {
    frameAnchor: "right",
    dx: -6,
    position ({ x: t, y: n }, e, r, o) {
        r[e] = -n, o[e] = -t;
    }
};
function eg(t) {
    return null == t || "function" == typeof t ? t : `${t}`.trim().toLowerCase().startsWith("node:") ? rg(sg(t)) : rg(function(t) {
        return (n)=>n.data?.[t];
    }(t));
}
function rg(t) {
    return (n, e)=>Rr1(t(n), t(e));
}
function og(t = "/") {
    if ("/" === (t = `${t}`)) return (t)=>t;
    if (1 !== t.length) throw new Error("delimiter must be exactly one character");
    const n = t.charCodeAt(0);
    return (t)=>t.map((t)=>(function(t, n) {
                if (n === ig) throw new Error("delimiter cannot be backslash");
                let e = !1;
                for(let r = 0, o = t.length; r < o; ++r){
                    switch(t.charCodeAt(r)){
                        case ig:
                            if (!e) {
                                e = !0;
                                continue;
                            }
                            break;
                        case n:
                            e ? (t = t.slice(0, r - 1) + t.slice(r), --r, --o) : t = t.slice(0, r) + "/" + t.slice(r + 1);
                            break;
                        case ag:
                            e ? (t = t.slice(0, r) + "\\\\" + t.slice(r), r += 2, o += 2) : (t = t.slice(0, r) + "\\" + t.slice(r), ++r, ++o);
                    }
                    e = !1;
                }
                return t;
            })(t, n));
}
const ig = 92, ag = 47;
function lg(t) {
    return Zo(t) && "function" == typeof t.node;
}
function sg(t) {
    if (lg(t)) return t.node;
    if ((t = `${t}`.trim().toLowerCase()).startsWith("node:")) {
        switch(t){
            case "node:name":
                return fg;
            case "node:path":
                return ug;
            case "node:internal":
                return pg;
            case "node:external":
                return yg;
            case "node:depth":
                return hg;
            case "node:height":
                return dg;
        }
        throw new Error(`invalid node value: ${t}`);
    }
}
function cg(t) {
    if (lg(t)) return t.node;
    if (Zo(n = t) && "function" == typeof n.link) return t.link;
    var n;
    if ((t = `${t}`.trim().toLowerCase()).startsWith("node:") || t.startsWith("parent:")) {
        switch(t){
            case "parent:name":
                return mg(fg);
            case "parent:path":
                return mg(ug);
            case "parent:depth":
                return mg(hg);
            case "parent:height":
                return mg(dg);
            case "node:name":
                return fg;
            case "node:path":
                return ug;
            case "node:internal":
                return pg;
            case "node:external":
                return yg;
            case "node:depth":
                return hg;
            case "node:height":
                return dg;
        }
        throw new Error(`invalid link value: ${t}`);
    }
}
function ug(t) {
    return t.id;
}
function fg(t) {
    return function(t) {
        let n = t.length;
        for(; --n > 0 && !gg(t, n););
        return function(t) {
            let n = !1;
            for(let e = 0, r = t.length; e < r; ++e){
                switch(t.charCodeAt(e)){
                    case 92:
                        if (!n) {
                            n = !0;
                            continue;
                        }
                    case 47:
                        n && (t = t.slice(0, e - 1) + t.slice(e), --e, --r);
                }
                n = !1;
            }
            return t;
        }(t.slice(n + 1));
    }(t.id);
}
function hg(t) {
    return t.depth;
}
function dg(t) {
    return t.height;
}
function pg(t) {
    return !!t.children;
}
function yg(t) {
    return !t.children;
}
function mg(t) {
    return (n, e)=>null == e ? void 0 : t(e);
}
function gg(t, n) {
    if ("/" === t[n]) {
        let e = 0;
        for(; n > 0 && "\\" === t[--n];)++e;
        if (!(1 & e)) return !0;
    }
    return !1;
}
const vg = 2, xg = 3, wg = 4;
function bg(t, n) {
    const e = [];
    for(const r in t){
        const o = t[r], i = n(o);
        void 0 !== i && e.push([
            r,
            ...ui1(o),
            i
        ]);
    }
    return e;
}
function kg(t, { fill: n, stroke: e, strokeWidth: r, strokeOpacity: o, strokeLinejoin: i, strokeLinecap: a, strokeMiterlimit: l, strokeDasharray: s, strokeDashoffset: c, marker: u, markerStart: f = u, markerEnd: h = u, dot: d = Ci1(f) && Ci1(h), text: p = "node:name", textStroke: y = "var(--plot-background)", title: m = "node:path", dx: g, dy: v, textAnchor: x, treeLayout: w = nn1, textLayout: b = w === nn1 || w === e15 ? "mirrored" : "normal", tip: k, ...$ } = {}) {
    if (void 0 === g && (g = Qm($.treeAnchor).dx), void 0 !== x) throw new Error("textAnchor is not a configurable tree option");
    function M(e) {
        return Lu(t, Jm({
            treeLayout: w,
            text: p,
            fill: void 0 === n ? "currentColor" : n,
            stroke: y,
            dx: g,
            dy: v,
            title: m,
            ...e,
            ...$
        }));
    }
    return b = _o(b, "textLayout", [
        "mirrored",
        "normal"
    ]), Oc(Fd(t, Km({
        treeLayout: w,
        markerStart: f,
        markerEnd: h,
        stroke: void 0 !== e ? e : void 0 === n ? "node:internal" : n,
        strokeWidth: r,
        strokeOpacity: o,
        strokeLinejoin: i,
        strokeLinecap: a,
        strokeMiterlimit: l,
        strokeDasharray: s,
        strokeDashoffset: c,
        ...$
    })), d ? ap(t, Jm({
        treeLayout: w,
        fill: void 0 === n ? "node:internal" : n,
        title: m,
        tip: k,
        ...$
    })) : null, null != p ? "mirrored" === b ? [
        M({
            textAnchor: "start",
            treeFilter: "node:external"
        }),
        M({
            textAnchor: "end",
            treeFilter: "node:internal",
            dx: -g
        })
    ] : M() : null);
}
function $g(t, n) {
    return kg(t, {
        ...n,
        treeLayout: e15
    });
}
const Mg = {
    ariaLabel: "waffle"
};
class Ag extends Xd {
    constructor(t, { unit: n = 1, gap: e = 1, round: r, render: o, multiple: i, ...a } = {}){
        super(t, {
            ...a,
            render: Sc(o, Eg("x"))
        }, Mg), this.unit = Math.max(0, n), this.gap = +e, this.round = Og(r), this.multiple = Sg(i);
    }
}
class Lg extends Gd {
    constructor(t, { unit: n = 1, gap: e = 1, round: r, render: o, multiple: i, ...a } = {}){
        super(t, {
            ...a,
            render: Sc(o, Eg("y"))
        }, Mg), this.unit = Math.max(0, n), this.gap = +e, this.round = Og(r), this.multiple = Sg(i);
    }
}
function Eg(t) {
    return function(n, e, r, o, i) {
        const { unit: a, gap: l, rx: s, ry: c, round: u } = this, { document: f } = i, h = r.channels[`${t}1`].value, d = r.channels[`${t}2`].value, p = this["y" === t ? "_width" : "_height"](e, r, o), y = this["y" === t ? "_x" : "_y"](e, r, o), m = a * function({ domain: t, range: n }) {
            return Ng(n) / Ng(t);
        }(e.scales[t]), { multiple: g = Math.max(1, Math.floor(Math.sqrt(p / m))) } = this, v = Math.min(p / g, m * g), x = m * g, w = "y" === t ? ([t, n])=>[
                t * v,
                -n * x
            ] : ([t, n])=>[
                n * x,
                t * v
            ], b = (p - g * v) / 2, k = "function" == typeof y ? (t)=>y(t) + b : y + b, $ = e[t](0), M = "plot-pattern-" + ++ic, A = f.createElementNS(n5.svg, "pattern");
        A.setAttribute("width", "y" === t ? v : x), A.setAttribute("height", "y" === t ? x : v), A.setAttribute("patternUnits", "userSpaceOnUse");
        const L = A.appendChild(f.createElementNS(n5.svg, "rect"));
        return L.setAttribute("x", l / 2), L.setAttribute("y", l / 2), L.setAttribute("width", ("y" === t ? v : x) - l), L.setAttribute("height", ("y" === t ? x : v) - l), null != s && L.setAttribute("rx", s), null != c && L.setAttribute("ry", c), Vs("svg:g", i).call(gc, this, o, i).call(this._transform, this, e).call((t)=>t.selectAll().data(n).enter().append(()=>A.cloneNode(!0)).attr("id", (t)=>`${M}-${t}`).select("rect").call(vc, this).call(uc, this, r)).call((e)=>e.selectAll().data(n).enter().append("path").attr("transform", "y" === t ? bu`translate(${k},${$})` : bu`translate(${$},${k})`).attr("d", (t)=>`M${zg(u(h[t] / a), u(d[t] / a), g).map(w).join("L")}Z`).attr("fill", (t)=>`url(#${M}-${t})`).attr("stroke", null == this.stroke ? null : (t)=>`url(#${M}-${t})`)).node();
    };
}
function zg(t, n, e) {
    if (t < 0 || n < 0) {
        const r = Math.ceil(-Math.min(t, n) / e);
        return zg(t + r * e, n + r * e, e).map(([t, n])=>[
                t,
                n - r
            ]);
    }
    return n < t ? zg(n, t, e) : [
        [
            0,
            Math.ceil(t / e)
        ],
        [
            Math.floor(t % e),
            Math.ceil(t / e)
        ],
        [
            Math.floor(t % e),
            Math.floor(t / e) + t % 1
        ],
        [
            Math.ceil(t % e),
            Math.floor(t / e) + t % 1
        ],
        ...t % e > e - 1 ? [] : [
            [
                Math.ceil(t % e),
                Math.floor(t / e)
            ],
            [
                e,
                Math.floor(t / e)
            ]
        ],
        [
            e,
            Math.floor(n / e)
        ],
        [
            Math.ceil(n % e),
            Math.floor(n / e)
        ],
        [
            Math.ceil(n % e),
            Math.floor(n / e) + n % 1
        ],
        [
            Math.floor(n % e),
            Math.floor(n / e) + n % 1
        ],
        ...n % e < 1 ? [] : [
            [
                Math.floor(n % e),
                Math.ceil(n / e)
            ],
            [
                0,
                Math.ceil(n / e)
            ]
        ]
    ];
}
function Og(t) {
    if (void 0 === t || !1 === t) return Number;
    if (!0 === t) return Math.round;
    if ("function" != typeof t) throw new Error(`invalid round: ${t}`);
    return t;
}
function Sg(t) {
    return void 0 === t ? void 0 : Math.max(1, Math.floor(t));
}
function Ng(t) {
    const [n, e] = T4(t);
    return e - n;
}
function Cg(t, n = {}) {
    return Go(n) || (n = {
        ...n,
        y: Mo,
        x2: Ao
    }), new Ag(t, Kf(fu(Pf1(n))));
}
function Tg(t, n = {}) {
    return Go(n) || (n = {
        ...n,
        x: Mo,
        y2: Ao
    }), new Lg(t, Qf(hu(Vf(n))));
}
const Rg = ({ marginLeft: t })=>[
        1,
        t
    ], Ig = ({ width: t, marginRight: n })=>[
        -1,
        t - n
    ], Wg = ({ width: t, marginLeft: n, marginRight: e })=>[
        0,
        (n + t - e) / 2
    ], jg = ({ marginTop: t })=>[
        1,
        t
    ], Bg = ({ height: t, marginBottom: n })=>[
        -1,
        t - n
    ], Fg = ({ height: t, marginTop: n, marginBottom: e })=>[
        0,
        (n + t - e) / 2
    ];
function Dg(t) {
    return "string" == typeof t ? {
        anchor: t
    } : t;
}
function qg(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = Pg(t));
    let { anchor: e = "left", padding: r = 1, r: o = n.r } = Dg(t);
    switch(`${e}`.toLowerCase()){
        case "left":
            e = Rg;
            break;
        case "right":
            e = Ig;
            break;
        case "middle":
            e = Wg;
            break;
        default:
            throw new Error(`unknown dodge anchor: ${e}`);
    }
    return Vg("x", "y", e, Oo(r), o, n);
}
function _g(t = {}, n = {}) {
    1 === arguments.length && ([t, n] = Pg(t));
    let { anchor: e = "bottom", padding: r = 1, r: o = n.r } = Dg(t);
    switch(`${e}`.toLowerCase()){
        case "top":
            e = jg;
            break;
        case "bottom":
            e = Bg;
            break;
        case "middle":
            e = Fg;
            break;
        default:
            throw new Error(`unknown dodge anchor: ${e}`);
    }
    return Vg("y", "x", e, Oo(r), o, n);
}
function Pg(t) {
    const { anchor: n, padding: e, ...r } = t, { r: o } = r;
    return [
        {
            anchor: n,
            padding: e,
            r: o
        },
        r
    ];
}
function Vg(t, n, e, r, o, i) {
    if (null != o && "number" != typeof o) {
        let { channels: t, sort: n, reverse: e } = i;
        t = Wi1(t), void 0 === t?.r && (i = {
            ...i,
            channels: {
                ...t,
                r: {
                    value: o,
                    scale: "r"
                }
            }
        }), void 0 === n && void 0 === e && (i.sort = {
            channel: "-r"
        });
    }
    return na(i, function(i, a, l, s, c, u) {
        let { [n]: f, r: h } = l;
        if (!l[n]) throw new Error(`missing channel: ${n}`);
        ({ [n]: f } = qs(l, s, u));
        const d = h ? void 0 : void 0 !== o ? Oo(o) : void 0 !== this.r ? this.r : 3;
        h && (h = vo(h.value, s[h.scale] || Ao, Float64Array));
        let [p, y] = e(c);
        const m = p ? Ug : Hg, g = new Float64Array(f.length), v = h ? (t)=>h[t] : ()=>d;
        for (let t of a){
            const n = r27();
            t = t.filter(h ? (t)=>jr2(f[t]) && Br2(h[t]) : (t)=>jr2(f[t]));
            const e = new Float64Array(2 * t.length + 2);
            for (const o of t){
                const t = v(o), i = p ? t + r : 0, a = f[o] - t, l = f[o] + t;
                let s = 2;
                n.queryInterval(a - r, l + r, ([, , t])=>{
                    const n = g[t] - i, a = f[o] - f[t], l = r + (h ? h[o] + h[t] : 2 * d), c = Math.sqrt(l * l - a * a);
                    e[s++] = n - c, e[s++] = n + c;
                });
                let c = e.slice(0, s);
                p && (c = c.filter((t)=>t >= 0));
                t: for (const t of c.sort(m)){
                    for(let n = 0; n < s; n += 2)if (e[n] + 1e-6 < t && t < e[n + 1] - 1e-6) continue t;
                    g[o] = t + i;
                    break;
                }
                n.insert([
                    a,
                    l,
                    o
                ]);
            }
        }
        p || (p = 1);
        for (const t of a)for (const n of t)g[n] = g[n] * p + y;
        return {
            data: i,
            facets: a,
            channels: {
                [t]: {
                    value: g,
                    source: null
                },
                [n]: {
                    value: f,
                    source: l[n]
                },
                ...h && {
                    r: {
                        value: h,
                        source: l.r
                    }
                }
            }
        };
    });
}
function Hg(t, n) {
    return Math.abs(t) - Math.abs(n);
}
function Ug(t, n) {
    return t - n;
}
function Yg(t, n) {
    return 1 === arguments.length && ({ basis: t, ...n } = t), Lp(Gg(t), n);
}
function Xg(t, n) {
    return 1 === arguments.length && ({ basis: t, ...n } = t), Ep(Gg(t), n);
}
function Gg(t) {
    if (void 0 === t) return Qg;
    if ("function" == typeof t) return Zg(ai1(t));
    if (/^p\d{2}$/i.test(t)) return Jg(Ro(t));
    switch(`${t}`.toLowerCase()){
        case "deviation":
            return nv;
        case "first":
            return Qg;
        case "last":
            return tv;
        case "max":
            return ev;
        case "mean":
            return rv;
        case "median":
            return ov;
        case "min":
            return iv;
        case "sum":
            return av;
        case "extent":
            return Kg;
    }
    throw new Error(`invalid basis: ${t}`);
}
function Zg(t) {
    return {
        mapIndex (n, e, r) {
            const o = +t(n, e);
            for (const t of n)r[t] = null === e[t] ? NaN : e[t] / o;
        }
    };
}
function Jg(t) {
    return Zg((n, e)=>t(n, (t)=>e[t]));
}
const Kg = {
    mapIndex (t, n, e) {
        const [r, o] = T4(t, (t)=>n[t]), i = o - r;
        for (const o of t)e[o] = null === n[o] ? NaN : (n[o] - r) / i;
    }
}, Qg = Zg((t, n)=>{
    for(let e = 0; e < t.length; ++e){
        const r = n[t[e]];
        if (Tr2(r)) return r;
    }
}), tv = Zg((t, n)=>{
    for(let e = t.length - 1; e >= 0; --e){
        const r = n[t[e]];
        if (Tr2(r)) return r;
    }
}), nv = {
    mapIndex (t, n, e) {
        const r = Mt(t, (t)=>n[t]), o = E3(t, (t)=>n[t]);
        for (const i of t)e[i] = null === n[i] ? NaN : o ? (n[i] - r) / o : 0;
    }
}, ev = Jg(ft1), rv = Jg(Mt), ov = Jg(vt1), iv = Jg(ut1), av = Jg(jt1);
function lv(t, n) {
    return cv("x", t, n);
}
function sv(t, n) {
    return cv("y", t, n);
}
function cv(t, n, e = {}) {
    let r, o = 1;
    if ("number" == typeof n) o = n, r = (t, n)=>+t + n;
    else {
        if ("string" == typeof n) {
            const t = n.startsWith("-") ? -1 : 1;
            [n, o] = ro(n.replace(/^[+-]/, "")), o *= t;
        }
        n = mi1(n), r = (t, e)=>n.offset(t, e);
    }
    const i = `${t}1`, a = `${t}2`, l = zp({
        [i]: (t)=>t.map((t)=>r(t, o)),
        [a]: (t)=>t
    }, e), s = l[a].transform;
    return l[a].transform = ()=>{
        const t = s(), [n, e] = T4(t);
        return t.domain = o < 0 ? [
            n,
            r(e, o)
        ] : [
            r(n, o),
            e
        ], t;
    }, l;
}
function uv(t, n = {}) {
    if ("string" == typeof t) switch(t.toLowerCase()){
        case "first":
            return hv(n);
        case "last":
            return dv(n);
    }
    if ("function" == typeof t) return kv(null, t, n);
    let e, r;
    for(e in t){
        if (void 0 !== r) throw new Error("ambiguous selector; multiple inputs");
        r = fv(t[e]);
    }
    if (void 0 === r) throw new Error(`invalid selector: ${t}`);
    return kv(e, r, n);
}
function fv(t) {
    if ("function" == typeof t) return t;
    switch(`${t}`.toLowerCase()){
        case "min":
            return wv;
        case "max":
            return bv;
    }
    throw new Error(`unknown selector: ${t}`);
}
function hv(t) {
    return kv(null, vv, t);
}
function dv(t) {
    return kv(null, xv, t);
}
function pv(t) {
    return kv("x", wv, t);
}
function yv(t) {
    return kv("y", wv, t);
}
function mv(t) {
    return kv("x", bv, t);
}
function gv(t) {
    return kv("y", bv, t);
}
function* vv(t) {
    yield t[0];
}
function* xv(t) {
    yield t[t.length - 1];
}
function* wv(t, n) {
    yield Tt1(t, (t)=>n[t]);
}
function* bv(t, n) {
    yield st1(t, (t)=>n[t]);
}
function kv(t, n, e) {
    if (null != t) {
        if (null == e[t]) throw new Error(`missing channel: ${t}`);
        t = e[t];
    }
    const r = ei1(e);
    return ta(e, (e, o)=>{
        const i = vo(e, r), a = vo(e, t), l = [];
        for (const t of o){
            const e = [];
            for (const r of i ? q7(t, (t)=>i[t]).values() : [
                t
            ])for (const t of n(r, a))e.push(t);
            l.push(e);
        }
        return {
            data: e,
            facets: l
        };
    });
}
zc.prototype.plot = function({ marks: t = [], ...n } = {}) {
    return Bh({
        ...n,
        marks: [
            ...t,
            this
        ]
    });
};
const mod1 = function() {
    return {
        Area: Td,
        Arrow: _d,
        BarX: Xd,
        BarY: Gd,
        Cell: Qd,
        Contour: Ty,
        Density: um,
        Dot: ip,
        Frame: Ah,
        Geo: $m,
        Hexgrid: Cm,
        Image: Im,
        Line: hp,
        Link: Bd,
        Mark: zc,
        Raster: xy,
        Rect: ph,
        RuleX: mu,
        RuleY: gu,
        Text: $u,
        TickX: oy,
        TickY: iy,
        Tip: Oh,
        Vector: Ku,
        WaffleX: Ag,
        WaffleY: Lg,
        area: Rd,
        areaX: Id,
        areaY: Wd,
        arrow: Vd,
        auto: gp,
        autoSpec: mp,
        axisFx: df1,
        axisFy: ff1,
        axisX: hf1,
        axisY: uf1,
        barX: Zd,
        barY: Jd,
        bin: sd,
        binX: ad,
        binY: ld,
        bollinger: ny,
        bollingerX: Qp,
        bollingerY: ty,
        boxX: sy,
        boxY: cy,
        cell: tp,
        cellX: np,
        cellY: ep,
        centroid: wm,
        circle: cp,
        cluster: $g,
        column: ui1,
        contour: Ry,
        crosshair: Wy,
        crosshairX: jy,
        crosshairY: By,
        delaunayLink: om,
        delaunayMesh: im,
        density: fm,
        differenceX: pm,
        differenceY: ym,
        dodgeX: qg,
        dodgeY: _g,
        dot: ap,
        dotX: lp,
        dotY: sp,
        filter: ia,
        find: Ua,
        formatIsoDate: nc,
        formatMonth: Qs,
        formatNumber: Ks,
        formatWeekday: tc,
        frame: Lh,
        geo: Mm,
        geoCentroid: bm,
        graticule: Lm,
        gridFx: xf1,
        gridFy: gf1,
        gridX: vf1,
        gridY: mf1,
        group: ga,
        groupX: ya,
        groupY: ma,
        groupZ: pa,
        hexagon: up,
        hexbin: zm,
        hexgrid: Nm,
        hull: am,
        identity: Ao,
        image: jm,
        indexOf: Mo,
        initializer: na,
        interpolateNearest: Oy,
        interpolateNone: Ay,
        interpolatorBarycentric: Ly,
        interpolatorRandomWalk: Sy,
        legend: Ff,
        line: dp,
        lineX: pp,
        lineY: yp,
        linearRegressionX: Ym,
        linearRegressionY: Xm,
        link: Fd,
        map: zp,
        mapX: Lp,
        mapY: Ep,
        marks: Oc,
        normalize: Gg,
        normalizeX: Yg,
        normalizeY: Xg,
        numberInterval: gi1,
        plot: Bh,
        pointer: jc,
        pointerX: Bc,
        pointerY: Fc,
        raster: by,
        rect: wh,
        rectX: bh,
        rectY: kh,
        reverse: la,
        ruleX: vu,
        ruleY: xu,
        scale: ys,
        select: uv,
        selectFirst: hv,
        selectLast: dv,
        selectMaxX: mv,
        selectMaxY: gv,
        selectMinX: pv,
        selectMinY: yv,
        shiftX: lv,
        shiftY: sv,
        shuffle: ca,
        sort: ua,
        sphere: Am,
        spike: ef1,
        stackX: Uf,
        stackX1: Yf1,
        stackX2: Xf,
        stackY: Gf1,
        stackY1: Zf,
        stackY2: Jf,
        text: Lu,
        textX: Eu,
        textY: zu,
        tickX: ay,
        tickY: ly,
        timeInterval: oo,
        tip: Sh,
        transform: ta,
        tree: kg,
        treeLink: Km,
        treeNode: Jm,
        utcInterval: io,
        valueof: vo,
        vector: Qu,
        vectorX: tf1,
        vectorY: nf1,
        voronoi: lm,
        voronoiMesh: sm,
        waffleX: Cg,
        waffleY: Tg,
        window: Rp,
        windowX: Cp,
        windowY: Tp,
        default: null
    };
}();
var _computedKey, _computedKey1, _computedKey2;
function i30(e) {
    return null == e ? null : "number" == typeof e ? `${e}px` : `${e}`;
}
function r28(e) {
    return {
        "--input-width": i30(e)
    };
}
const o27 = {
    bubbles: !0
};
function a22(e) {
    e.preventDefault();
}
function l27({ currentTarget: e }) {
    (e.form || e).dispatchEvent(new Event("input", o27));
}
function u25(e) {
    return e.checkValidity();
}
function s31(e) {
    return e;
}
let c25 = 0;
function f23() {
    return "inputs-3a86ea-" + ++c25;
}
function d22(t, n) {
    if (t) return t = r`<label>${t}`, void 0 !== n && (t.htmlFor = n.id = f23()), t;
}
function p23(t = "≡", { label: n = "", value: r1, reduce: o, disabled: u, required: c = !1, width: f } = {}) {
    const p1 = "string" == typeof t || t instanceof Node;
    p1 ? (c || void 0 !== r1 || (r1 = 0), void 0 === o && (o = (e = 0)=>e + 1), u = new Set(u ? [
        t
    ] : []), t = [
        [
            t,
            o
        ]
    ]) : (c || void 0 !== r1 || (r1 = null), u = new Set(!0 === u ? Array.from(t, ([e])=>e) : u || void 0));
    const m = r`<form class=inputs-3a86ea>`;
    m.addEventListener("submit", a22);
    const v = {
        width: i30(f)
    }, h = Array.from(t, ([t, n = s31])=>{
        if ("function" != typeof n) throw new TypeError("reduce is not a function");
        return r`<button disabled=${u.has(t)} style=${v} onclick=${(e)=>{
            m.value = n(m.value), l27(e);
        }}>${t}`;
    });
    return (n = d22(n, p1 ? h[0] : void 0)) && m.append(n), m.append(...h), m.value = r1, m;
}
function m24(e) {
    return Array.isArray(e) ? e : Array.from(e);
}
function v26(e) {
    return !!e && "function" == typeof e[Symbol.iterator];
}
function h30(e) {
    return v26(e.columns) ? e.columns : e.schema && v26(e.schema.fields) ? Array.from(e.schema.fields, (e)=>e.name) : "function" == typeof e.columnNames ? e.columnNames() : void 0;
}
function $23(e) {
    return null == e ? "" : `${e}`;
}
const y22 = N18((e)=>{
    const t = b20(e);
    return (e)=>null == e ? "" : "number" == typeof e ? t(e) : e instanceof Date ? k16(e) : `${e}`;
}), b20 = N18((e)=>(t)=>0 === t ? "0" : t.toLocaleString(e)), g22 = y22(), w22 = b20();
function x18(e) {
    const t = e.toString(), n = t.length;
    let i, r = -1;
    e: for(let e = 1; e < n; ++e)switch(t[e]){
        case ".":
            r = i = e;
            break;
        case "0":
            0 === r && (r = e), i = e;
            break;
        default:
            if (!+t[e]) break e;
            r > 0 && (r = 0);
    }
    return r > 0 ? t.slice(0, r) + t.slice(i + 1) : t;
}
function k16(e) {
    return t18(e, "Invalid Date");
}
function N18(e) {
    let t, n = N18;
    return (i = "en")=>i === n ? t : t = e(n = i);
}
function A20(e, t) {
    return E17(t) - E17(e) || (e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN);
}
function S16(e, t) {
    return E17(t) - E17(e) || (t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN);
}
function E17(e) {
    return null != e && !Number.isNaN(e);
}
const O16 = ([e])=>e, z20 = ([, e])=>e;
function j18({ multiple: e, render: t, selectedIndexes: n, select: i }) {
    return function(r, { locale: o, keyof: u = r instanceof Map ? O16 : s31, valueof: c = r instanceof Map ? z20 : s31, format: f = ((e)=>(t, n, i)=>e(u(t, n, i)))(y22(o)), multiple: d, key: p, value: v, disabled: h = !1, sort: $, unique: b, ...g } = {}) {
        if ("function" != typeof u) throw new TypeError("keyof is not a function");
        if ("function" != typeof c) throw new TypeError("valueof is not a function");
        if ("function" != typeof f) throw new TypeError("format is not a function");
        void 0 !== e && (d = e), $ = function(e) {
            if (void 0 === e || !1 === e) return;
            if (!0 === e || "ascending" === e) return A20;
            if ("descending" === e) return S16;
            if ("function" == typeof e) return e;
            throw new TypeError("sort is not a function");
        }($);
        let w = +d;
        void 0 === v && (v = void 0 !== p && r instanceof Map ? w > 0 ? Array.from(p, (e)=>r.get(e)) : r.get(p) : void 0), b = !!b;
        let x = (r = m24(r)).map((e, t)=>[
                u(e, t, r),
                t
            ]);
        void 0 !== $ && x.sort(([e], [t])=>$(e, t)), b && (x = [
            ...new Map(x.map((e)=>[
                    q19(e[0]),
                    e
                ])).values()
        ]);
        const k = x.map(z20);
        !0 === d ? w = Math.max(1, Math.min(10, k.length)) : w > 0 ? d = !0 : (d = !1, w = void 0);
        const [N, E] = t(r, k, function(e, t, n, i, r) {
            const o = new Set(void 0 === n ? [] : i ? m24(n) : [
                n
            ]);
            if (!o.size) return ()=>!1;
            const a = new Set;
            for (const n of t)o.has(r(e[n], n, e)) && a.add(n);
            return (e)=>a.has(e);
        }(r, k, v, d, c), function(e, t, n, i) {
            if ("boolean" == typeof n) return n;
            const r = new Set(m24(n)), o = new Set;
            for (const n of t)r.has(i(e[n], n, e)) && o.add(n);
            return (e)=>o.has(e);
        }(r, k, h, c), {
            ...g,
            format: f,
            multiple: d,
            size: w
        });
        function j(e) {
            if (e && e.isTrusted && N.removeEventListener("change", l27), d) v = n(E).map((e)=>c(r[e], e, r));
            else {
                const e = function(e) {
                    return e.value ? +e.value : -1;
                }(E);
                v = e < 0 ? null : c(r[e], e, r);
            }
        }
        return N.addEventListener("input", j), N.addEventListener("change", l27), N.addEventListener("submit", a22), j(), Object.defineProperty(N, "value", {
            get: ()=>v,
            set (e) {
                if (d) {
                    const t = new Set(e);
                    for (const e of E){
                        const n = +e.value;
                        i(e, t.has(c(r[n], n, r)));
                    }
                } else E.value = k.find((t)=>e === c(r[t], t, r));
                j();
            }
        });
    };
}
function q19(e) {
    return null !== e && "object" == typeof e ? e.valueOf() : e;
}
function M23(t, n) {
    return j18({
        multiple: t,
        render (i, r1, o, a, { format: l, label: u }) {
            const s = r`<form class="inputs-3a86ea inputs-3a86ea-checkbox">
      ${d22(u)}<div>
        ${r1.map((t)=>r`<label><input type=${n} disabled=${"function" == typeof a ? a(t) : a} name=input value=${t} checked=${o(t)}>${l(i[t], t, i)}`)}
      </div>
    </form>`;
            return [
                s,
                D19(s.elements.input, t)
            ];
        },
        selectedIndexes: (e)=>Array.from(e).filter((e)=>e.checked).map((e)=>+e.value),
        select (e, t) {
            e.checked = t;
        }
    });
}
const T15 = M23(!1, "radio"), L19 = M23(!0, "checkbox");
function P20({ label: t, value: n, values: i, disabled: r1 } = {}) {
    const o = r`<input class=inputs-3a86ea-input type=checkbox name=input disabled=${r1}>`, a = r`<form class="inputs-3a86ea inputs-3a86ea-toggle">${d22(t, o)}${o}`;
    return Object.defineProperty(a, "value", {
        get: ()=>void 0 === i ? o.checked : i[o.checked ? 0 : 1],
        set (e) {
            o.checked = void 0 === i ? !!e : e === i[0];
        }
    }), void 0 !== n && (a.value = n), a;
}
function D19(e, t) {
    return void 0 === e ? new _17(t ? [] : null) : void 0 === e.length ? new (t ? F19 : C18)(e) : e;
}
_computedKey = Symbol.iterator;
class _17 {
    constructor(e){
        this._value = e;
    }
    get value() {
        return this._value;
    }
    set value(e) {}
    *[_computedKey]() {}
}
_computedKey1 = Symbol.iterator;
class C18 {
    constructor(e){
        this._input = e;
    }
    get value() {
        const { _input: e } = this;
        return e.checked ? e.value : "";
    }
    set value(e) {
        const { _input: t } = this;
        t.checked || (t.checked = $23(e) === t.value);
    }
    *[_computedKey1]() {
        yield this._input;
    }
}
_computedKey2 = Symbol.iterator;
class F19 {
    constructor(e){
        this._input = e, this._value = e.checked ? [
            e.value
        ] : [];
    }
    get value() {
        return this._value;
    }
    set value(e) {
        const { _input: t } = this;
        t.checked || (t.checked = $23(e) === t.value, this._value = t.checked ? [
            t.value
        ] : []);
    }
    *[_computedKey2]() {
        yield this._input;
    }
}
function I17(t) {
    if (void 0 === t) return [
        null,
        null
    ];
    const n = f23();
    return [
        r`<datalist id=${n}>${Array.from(t, (t)=>r`<option value=${$23(t)}>`)}`,
        n
    ];
}
function K21(t, n, i, { validate: r1 = u25, submit: o } = {}, { get: s = (e)=>e.value, set: c = (e, t)=>e.value = $23(t), same: f = (e, t)=>e.value === t, after: d = (e)=>n.after(e) } = {}) {
    const p = (o = !0 === o ? "Submit" : o || null) ? r`<button type=submit disabled>${o}` : null;
    function m() {
        if (r1(n)) return i = s(n), !0;
    }
    return o && d(p), c(n, i), i = r1(n) ? s(n) : void 0, t.addEventListener("submit", function(e) {
        a22(e), o && (m() ? (p.disabled = !0, l27(e)) : n.reportValidity());
    }), n.oninput = function(e) {
        o ? (p.disabled = f(n, i), e.stopPropagation()) : m() || e.stopPropagation();
    }, Object.defineProperty(t, "value", {
        get: ()=>i,
        set (e) {
            c(n, e), m();
        }
    });
}
function H21({ label: t, value: n = "", type: i = "text", placeholder: o, pattern: a, spellcheck: l, autocomplete: u, autocapitalize: s, min: c, max: f, minlength: p, maxlength: m, required: v = p > 0, datalist: h, readonly: $, disabled: y, width: b, ...g } = {}) {
    const [w, x] = I17(h), k = r`<input
    type=${i}
    name=text
    list=${x}
    readonly=${$}
    disabled=${y}
    required=${v}
    min=${c}
    max=${f}
    minlength=${p}
    maxlength=${m}
    pattern=${a}
    spellcheck=${B17(l)}
    autocomplete=${G21(u)}
    autocapitalize=${G21(s)}
    placeholder=${o}
  >`;
    return K21(r`<form class=inputs-3a86ea style=${r28(b)}>
    ${d22(t, k)}<div class=inputs-3a86ea-input>
      ${k}
    </div>${w}
  </form>`, k, n, g);
}
function R17(e) {
    return H21({
        ...e,
        type: "email"
    });
}
function V18(e) {
    return H21({
        ...e,
        type: "tel"
    });
}
function W18(e) {
    return H21({
        ...e,
        type: "url"
    });
}
function U16(e) {
    return H21({
        ...e,
        type: "password"
    });
}
function B17(e) {
    return null == e ? null : `${e}`;
}
function G21(e) {
    return null == e ? null : `${!1 === e ? "off" : !0 === e ? "on" : e}`;
}
function J21({ label: t, value: n, required: i, datalist: o, readonly: a, disabled: l, width: u, ...s } = {}) {
    const [c, p] = I17(o), m = f23(), v = r`<input
    type=color
    name=text
    value=${n}
    id=${m}
    list=${p}
    readonly=${a}
    disabled=${l}
    required=${i}
  >`, h = r`<output
    for=${m}
  >`;
    h.value = v.value, v.addEventListener("input", ()=>h.value = v.value);
    return K21(r`<form class=inputs-3a86ea style=${r28(u)}>
    ${d22(t, v)}<div class=inputs-3a86ea-input>
      <div class=inputs-3a86ea-input>${v}${h}</div>
    </div>${c}
  </form>`, v, n, s, {
        after: (e)=>v.parentNode.after(e)
    });
}
const Q18 = {
    type: "date",
    get: (e)=>e.valueAsDate,
    set: (e, t)=>e.value = ne6(t),
    same: (e, t)=>+e.valueAsDate == +t,
    format: ne6
}, X21 = {
    type: "datetime-local",
    get: (e)=>e.value ? new Date(e.value) : null,
    set: (e, t)=>e.value = ie6(t),
    same: (e, t)=>+new Date(e.value) == +t,
    format: ie6
};
function Y20({ label: t, min: n, max: i, required: o, readonly: a, disabled: l, width: u, value: s, ...c } = {}, { type: f, format: p, ...m }) {
    const v = r`<input type=${f} name=date readonly=${a} disabled=${l} required=${o} min=${p(n)} max=${p(i)}>`;
    return K21(r`<form class=inputs-3a86ea style=${r28(u)}>
    ${d22(t, v)}<div class=inputs-3a86ea-input>
      ${v}
    </div>
  </form>`, v, te6(s), c, m);
}
function Z21(e) {
    return Y20(e, Q18);
}
function ee5(e) {
    return Y20(e, X21);
}
function te6(e) {
    return e instanceof Date && !isNaN(e) ? e : "string" == typeof e ? o24(e, null) : null == e || isNaN(e = +e) ? null : new Date(+e);
}
function ne6(e) {
    return (e = te6(e)) ? e.toISOString().slice(0, 10) : e;
}
function ie6(e) {
    return (e = te6(e)) ? new Date(+e - 1e3 * e.getTimezoneOffset() * 60).toISOString().slice(0, 16) : e;
}
function re6(e, t) {
    return (Array.isArray(e) ? ae7 : ue6)(e, t);
}
function oe7(t) {
    return r`<div>${t}`;
}
function ae7(e, { template: t = oe7 } = {}) {
    let n = (e = [
        ...e
    ]).map(({ value: e })=>e);
    return Object.defineProperty(t(e), "value", {
        get () {
            for(let t = 0, i = e.length; t < i; ++t){
                const i = e[t].value;
                Object.is(i, n[t]) || (n = [
                    ...n
                ], n[t] = i);
            }
            return n;
        },
        set (t = []) {
            for(let n = 0, i = e.length; n < i; ++n)e[n].value = t[n];
        }
    });
}
function le5(t) {
    return r`<div>${Object.values(t)}`;
}
function ue6(e, { template: t = le5 } = {}) {
    e = {
        ...e
    };
    let n = Object.fromEntries(Object.entries(e).map(([e, { value: t }])=>[
            e,
            t
        ]));
    return Object.defineProperty(t(e), "value", {
        get () {
            for(const t in n){
                const i = e[t].value;
                Object.is(i, n[t]) || (n = {
                    ...n
                }, n[t] = i);
            }
            return n;
        },
        set (t = {}) {
            for(const n in e)e[n].value = t[n];
        }
    });
}
function se6({ label: t, required: n, accept: i, capture: o, multiple: a, disabled: l, width: u, value: s, submit: c, transform: f = (e)=>e, ...p } = {}) {
    const m = r`<input
    type=file
    name=file
    disabled=${l}
    required=${n}
    accept=${i}
    capture=${o}
    multiple=${a}
  >`;
    return K21(r`<form class=inputs-3a86ea style=${r28(u)}>
    ${d22(t, m)}<div class=inputs-3a86ea-input>
      ${m}
    </div>
  </form>`, m, void 0, p, {
        get: (e)=>a ? Array.from(e.files, (e)=>f(e)) : e.files.length ? f(e.files[0]) : null,
        set: ()=>{},
        same: ()=>!1
    });
}
const ce6 = 1e-6;
function fe5(e, t) {
    return arguments.length < 2 && (t = e, e = void 0), void 0 === e && (e = []), pe4({
        extent: e
    }, t);
}
function de5(e = [
    0,
    1
], t) {
    return pe4({
        extent: e,
        range: !0
    }, t);
}
function pe4({ extent: [t, n], range: i }, { format: o = x18, transform: l, invert: c, label: f = "", value: p, step: m, disabled: v, placeholder: h, validate: $ = u25, width: y } = {}) {
    let b;
    if ("function" != typeof o) throw new TypeError("format is not a function");
    (null == t || isNaN(t = +t)) && (t = -1 / 0), (null == n || isNaN(n = +n)) && (n = 1 / 0), t > n && ([t, n] = [
        n,
        t
    ], void 0 === l && (l = me6)), void 0 !== m && (m = +m);
    const g = r`<input type=number min=${isFinite(t) ? t : null} max=${isFinite(n) ? n : null} step=${null == m ? "any" : m} name=number required placeholder=${h} oninput=${function(e) {
        const t = A(g.valueAsNumber);
        if (isFinite(t) && (i && (i.valueAsNumber = l(t)), $(g))) return void (b = t);
        e && e.stopPropagation();
    }} disabled=${v}>`;
    let w;
    if (i) {
        if (void 0 === l && (l = s31), "function" != typeof l) throw new TypeError("transform is not a function");
        if (void 0 === c && (c = void 0 === l.invert ? (k = l) === s31 || k === me6 ? k : k === Math.sqrt ? ve3 : k === Math.log ? Math.exp : k === Math.exp ? Math.log : (e)=>(function(e, t, n) {
                let i, r, o, a = 100;
                n = void 0 === n ? 0 : +n, t = +t;
                do {
                    r = e(n), o = e(n + ce6), r === o && (o = r + ce6), n -= i = -1e-6 * (r - t) / (r - o);
                }while (a-- > 0 && Math.abs(i) > ce6)
                return a < 0 ? NaN : n;
            })(k, e, e) : l.invert), "function" != typeof c) throw new TypeError("invert is not a function");
        let r1 = +l(t), a = +l(n);
        r1 > a && ([r1, a] = [
            a,
            r1
        ]), i = r`<input type=range min=${isFinite(r1) ? r1 : null} max=${isFinite(a) ? a : null} step=${void 0 === m || l !== s31 && l !== me6 ? "any" : m} name=range oninput=${function(e) {
            const r = A(c(i.valueAsNumber));
            if (isFinite(r) && (g.valueAsNumber = Math.max(t, Math.min(n, r)), $(g))) return b = g.valueAsNumber, void (g.value = o(b));
            e && e.stopPropagation();
        }} disabled=${v}>`, w = l === s31 ? i : r`<input type=range min=${t} max=${n} step=${void 0 === m ? "any" : m} name=range disabled=${v}>`;
    } else i = null, l = c = s31;
    var k;
    const N = r`<form class=inputs-3a86ea style=${r28(y)}>
    ${d22(f, g)}<div class=inputs-3a86ea-input>
      ${g}${i}
    </div>
  </form>`;
    function A(e) {
        return w ? (e = Math.max(t, Math.min(n, e)), isFinite(e) ? (w.valueAsNumber = e, w.valueAsNumber) : e) : +e;
    }
    return N.addEventListener("submit", a22), Object.defineProperty(N, "value", {
        get: ()=>b,
        set (e) {
            e = A(e), isFinite(e) && (g.valueAsNumber = e, i && (i.valueAsNumber = l(e)), $(g) && (b = e, g.value = o(b)));
        }
    }), void 0 === p && w && (p = w.valueAsNumber), void 0 !== p && (N.value = p), N;
}
function me6(e) {
    return -e;
}
function ve3(e) {
    return e * e;
}
function he5(t, { locale: n, format: i = we2(n), label: o, query: l = "", placeholder: u = "Search", columns: s = h30(t), spellcheck: c, autocomplete: f, autocapitalize: p, filter: v = void 0 === s ? $e1 : ye4(s), datalist: y, disabled: b, required: g = !0, width: w } = {}) {
    let x = [];
    t = m24(t), g = !!g;
    const [k, N] = I17(y), A = r`<input
    name=input
    type=search
    list=${N}
    disabled=${b}
    spellcheck=${B17(c)}
    autocomplete=${G21(f)}
    autocapitalize=${G21(p)}
    placeholder=${u}
    value=${l}
    oninput=${O}
  >`, S = r`<output name=output>`, E = r`<form class=inputs-3a86ea style=${r28(w)}>
    ${d22(o, A)}<div class=inputs-3a86ea-input>
      ${A}${S}
    </div>${k}
  </form>`;
    function O() {
        x = A.value || g ? t.filter(v(A.value)) : [], void 0 !== s && (x.columns = s), S.value = i(x.length);
    }
    return E.addEventListener("submit", a22), O(), Object.defineProperties(E, {
        value: {
            get: ()=>x
        },
        query: {
            get: ()=>l,
            set (e) {
                l = A.value = $23(e), O();
            }
        }
    });
}
function $e1(e) {
    const t = `${e}`.split(/\s+/g).filter((e)=>e).map(ge6);
    return (e)=>{
        if (null == e) return !1;
        if ("object" == typeof e) e: for (const n of t){
            for (const t of be4(e))if (n.test(t)) continue e;
            return !1;
        }
        else for (const n of t)if (!n.test(e)) return !1;
        return !0;
    };
}
function ye4(e) {
    return (t)=>{
        const n = `${t}`.split(/\s+/g).filter((e)=>e).map(ge6);
        return (t)=>{
            e: for (const i of n){
                for (const n of e)if (i.test(t[n])) continue e;
                return !1;
            }
            return !0;
        };
    };
}
function* be4(e) {
    for(const t in e)yield e[t];
}
function ge6(e) {
    return new RegExp(`(?:^|[^\\p{L}-])${function(e) {
        return e.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
    }(e)}`, "iu");
}
const we2 = N18((e)=>{
    const t = b20(e);
    return (e)=>`${t(e)} result${1 === e ? "" : "s"}`;
}), xe3 = j18({
    render (t, n, i, o, { format: a, multiple: l, size: u, label: s, width: c }) {
        const f = r`<select class=inputs-3a86ea-input disabled=${!0 === o} multiple=${l} size=${u} name=input>
      ${n.map((n)=>r`<option value=${n} disabled=${"function" == typeof o && o(n)} selected=${i(n)}>${$23(a(t[n], n, t))}`)}
    </select>`;
        return [
            r`<form class=inputs-3a86ea style=${r28(c)}>${d22(s, f)}${f}`,
            f
        ];
    },
    selectedIndexes: (e)=>Array.from(e.selectedOptions, (e)=>+e.value),
    select (e, t) {
        e.selected = t;
    }
});
function Ne2(t, n = {}) {
    const { rows: r1 = 11.5, height: o, maxHeight: a = void 0 === o ? (r1 + 1) * 22 - 1 : void 0, width: l = {}, maxWidth: u } = n, s = f23(), c = r`<form class="inputs-3a86ea inputs-3a86ea-table" id=${s} style=${{
        height: i30(o),
        maxHeight: i30(a),
        width: "string" == typeof l || "number" == typeof l ? i30(l) : void 0,
        maxWidth: i30(u)
    }}>`;
    return t && "function" == typeof t.then ? (Object.defineProperty(c, "value", {
        configurable: !0,
        set () {
            throw new Error("cannot set value while data is unresolved");
        }
    }), Promise.resolve(t).then((e)=>Ae1({
            root: c,
            id: s
        }, e, n))) : Ae1({
        root: c,
        id: s
    }, t, n), c;
}
function Ae1({ root: t, id: n }, r1, { columns: o = h30(r1), value: a, required: l = !0, sort: u, reverse: c = !1, format: f, locale: d, align: p, header: v, rows: $ = 11.5, width: g = {}, multiple: w = !0, select: x = !0, layout: N } = {}) {
    o = void 0 === o ? function(e) {
        const t = new Set;
        for (const n of e)for(const e in n)t.add(e);
        return Array.from(t);
    }(r1) : m24(o), void 0 === N && (N = o.length >= 12 ? "auto" : "fixed"), f = function(e = {}, t, n, i) {
        const r = Object.create(null);
        for (const o of n)if (o in e) r[o] = e[o];
        else switch(Oe1(t, o)){
            case "number":
                r[o] = b20(i);
                break;
            case "date":
                r[o] = k16;
                break;
            default:
                r[o] = y22(i);
        }
        return r;
    }(f, r1, o, d), p = function(e = {}, t, n) {
        const i = Object.create(null);
        for (const r of n)r in e ? i[r] = e[r] : "number" === Oe1(t, r) && (i[r] = "right");
        return i;
    }(p, r1, o);
    let O = [], z = [], j = r1[Symbol.iterator](), q = 0, M = function(e) {
        if ("number" == typeof e.length) return e.length;
        if ("number" == typeof e.size) return e.size;
        if ("function" == typeof e.numRows) return e.numRows();
    }(r1), T = P(2 * $);
    function L() {
        q >= 0 && (q = j = void 0, z = Uint32Array.from(O = m24(r1), (e, t)=>t), M = z.length);
    }
    function P(e) {
        if (e = Math.floor(e), void 0 !== M) return Math.min(M, e);
        if (e <= q) return e;
        for(; e > q;){
            const { done: e, value: t } = j.next();
            if (e) return M = q;
            z.push(q++), O.push(t);
        }
        return q;
    }
    let D = null, _ = !1, C = new Set, F = null, I = null;
    const K = r`<tbody>`, H = r`<tr><td>${x ? r`<input type=${w ? "checkbox" : "radio"} name=${w ? null : "radio"}>` : null}</td>${o.map(()=>r`<td>`)}`, R = r`<tr><th>${x ? r`<input type=checkbox onclick=${function(e) {
        if (L(), this.checked) {
            C = new Set(z);
            for (const e of K.childNodes)Se2(e).checked = !0;
        } else {
            for (let e of C)U(e);
            F = I = null, e.detail && e.currentTarget.blur();
        }
        X();
    }} disabled=${!w}>` : null}</th>${o.map((t)=>r`<th title=${t} onclick=${(e)=>Q(e, t)}><span></span>${v && t in v ? v[t] : t}</th>`)}</tr>`;
    function V(e, t) {
        if (q === e) {
            for(; e < t; ++e)W(j.next().value, e);
            q = t;
        } else for(let n; e < t; ++e)n = z[e], W(O[n], n);
    }
    function W(e, t) {
        const n = H.cloneNode(!0), i = Se2(n);
        if (null != i && (i.onclick = J, i.checked = C.has(t), i.value = t), null != e) for(let i = 0; i < o.length; ++i){
            let a = o[i], l = e[a];
            E17(l) && (l = f[a](l, t, r1), l instanceof Node || (l = document.createTextNode(l)), n.childNodes[i + 1].appendChild(l));
        }
        K.append(n);
    }
    function U(e) {
        L();
        let t = z.indexOf(e);
        if (t < K.childNodes.length) {
            Se2(K.childNodes[t]).checked = !1;
        }
        C.delete(e);
    }
    function B(e) {
        L();
        let t = z.indexOf(e);
        if (t < K.childNodes.length) {
            Se2(K.childNodes[t]).checked = !0;
        }
        C.add(e);
    }
    function* G(e, t) {
        if (L(), (e = z.indexOf(e)) < (t = z.indexOf(t))) for(; e <= t;)yield z[e++];
        else for(; t <= e;)yield z[t++];
    }
    function J(e) {
        L();
        let t = +this.value;
        if (w) if (e.shiftKey) {
            if (null === F) F = C.size ? function(e) {
                return e[Symbol.iterator]().next().value;
            }(C) : z[0];
            else for (let e of G(F, I))U(e);
            I = t;
            for (let e of G(F, I))B(e);
        } else F = I = t, C.has(t) ? (U(t), F = I = null, e.detail && e.currentTarget.blur()) : B(t);
        else {
            for (let e of C)U(e);
            B(t);
        }
        X();
    }
    function Q(e, n) {
        L();
        const i = e.currentTarget;
        let r;
        if (D === i && e.metaKey) Ee3(D).textContent = "", D = null, _ = !1, r = A20;
        else {
            D === i ? _ = !_ : (D && (Ee3(D).textContent = ""), D = i, _ = e.altKey);
            const t = _ ? S16 : A20;
            r = (e, i)=>t(O[e][n], O[i][n]), Ee3(i).textContent = _ ? "▾" : "▴";
        }
        for(z.sort(r), C = new Set(Array.from(C).sort(r)), t.scrollTo(t.scrollLeft, 0); K.firstChild;)K.firstChild.remove();
        V(0, T = P(2 * $)), F = I = null, X();
    }
    function X() {
        const e = Se2(R);
        null != e && (e.disabled = !w && !C.size, e.indeterminate = w && C.size && C.size !== M, e.checked = C.size, a = void 0);
    }
    if (t.appendChild(r.fragment`<table style=${{
        tableLayout: N
    }}>
  <thead>${P(1) || o.length ? R : null}</thead>
  ${K}
</table>
<style>${o.map((e, t)=>{
        const r = [];
        if (null != p[e] && r.push(`text-align:${p[e]}`), null != g[e] && r.push(`width:${i30(g[e])}`), r.length) return `#${n} tr>:nth-child(${t + 2}){${r.join(";")}}`;
    }).filter(s31).join("\n")}</style>`), t.addEventListener("scroll", ()=>{
        t.scrollHeight - t.scrollTop < $ * 22 * 1.5 && T < P(T + 1) && V(T, T = P(T + $));
    }), void 0 === u && c && (L(), z.reverse()), void 0 !== a) {
        if (L(), w) {
            const e = new Set(a);
            C = new Set(z.filter((t)=>e.has(O[t])));
        } else {
            const e = O.indexOf(a);
            C = e < 0 ? new Set : new Set([
                e
            ]);
        }
        X();
    }
    if (P(1) ? V(0, T) : K.append(r`<tr>${o.length ? r`<td>` : null}<td rowspan=${o.length} style="padding-left: var(--length3); font-style: italic;">No results.</td></tr>`), void 0 !== u) {
        let e = o.indexOf(u);
        e >= 0 && (c && (D = R.childNodes[e + 1]), Q({
            currentTarget: R.childNodes[e + 1]
        }, o[e]));
    }
    return Object.defineProperty(t, "value", {
        get () {
            if (void 0 === a) if (L(), w) (a = Array.from(l && 0 === C.size ? z : C, (e)=>O[e])).columns = o;
            else if (C.size) {
                const [e] = C;
                a = O[e];
            } else a = null;
            return a;
        },
        set (e) {
            if (L(), w) {
                const t = new Set(e), n = new Set(z.filter((e)=>t.has(O[e])));
                for (const e of C)n.has(e) || U(e);
                for (const e of n)C.has(e) || B(e);
            } else {
                const t = O.indexOf(e);
                C = t < 0 ? new Set : new Set([
                    t
                ]);
            }
            a = void 0;
        }
    });
}
function Se2(e) {
    return e.firstChild.firstChild;
}
function Ee3(e) {
    return e.firstChild;
}
function Oe1(e, t) {
    if ("function" == typeof (n = e).getChild && "function" == typeof n.toArray && n.schema && Array.isArray(n.schema.fields)) return function(e, t) {
        const n = e.schema.fields.find((e)=>e.name === t);
        switch(n?.type.typeId){
            case 8:
            case 10:
                return 1 === n.type.unit ? "date" : "number";
            case 2:
            case 3:
            case 7:
            case 9:
                return "number";
        }
    }(e, t);
    var n;
    for (const n of e){
        if (null == n) continue;
        const e = n[t];
        if (null != e) return "number" == typeof e ? "number" : e instanceof Date ? "date" : void 0;
    }
}
function ze1({ value: t = "", label: n, placeholder: i, spellcheck: a, autocomplete: l, autocapitalize: u, rows: s = 3, minlength: c, maxlength: f, required: p = c > 0, readonly: m, disabled: v, monospace: h = !1, resize: $ = s < 12, width: y, ...b } = {}) {
    const g = r`<textarea
    name=text
    readonly=${m}
    disabled=${v}
    required=${p}
    rows=${s}
    minlength=${c}
    maxlength=${f}
    spellcheck=${B17(a)}
    autocomplete=${G21(l)}
    autocapitalize=${G21(u)}
    placeholder=${i}
    onkeydown=${function(e) {
        if (b.submit && "Enter" === e.key && (e.metaKey || e.ctrlKey)) return w.dispatchEvent(new Event("submit", o27));
    }}
    style=${{
        width: y,
        fontFamily: h ? "var(--monospace, monospace)" : null,
        resize: $ ? null : "none"
    }}
  >`, w = r`<form class="inputs-3a86ea inputs-3a86ea-textarea" style=${r28(y)}>
    ${d22(n, g)}<div>
      ${g}
    </div>
  </form>`;
    return K21(w, g, t, b);
}
function je1(e) {
    const t = new EventTarget;
    return t.value = e, t;
}
function qe2(e) {
    return new Promise((t)=>{
        requestAnimationFrame(()=>{
            const n = e.closest(".observablehq");
            if (!n) return t();
            const i = new MutationObserver(()=>{
                n.contains(e) || (i.disconnect(), t());
            });
            i.observe(n, {
                childList: !0
            });
        });
    });
}
function Me5(e, t, n = qe2(e)) {
    const i = Le1(t), r = ()=>Te4(e, t);
    return r(), e.addEventListener(Le1(e), ()=>(Te4(t, e), t.dispatchEvent(new Event(i, o27)))), t.addEventListener(i, r), n.then(()=>t.removeEventListener(i, r)), e;
}
function Te4(e, t) {
    const n = function(e) {
        switch(e.type){
            case "range":
            case "number":
                return e.valueAsNumber;
            case "date":
                return e.valueAsDate;
            case "checkbox":
                return e.checked;
            case "file":
                return e.multiple ? e.files : e.files[0];
            default:
                return e.value;
        }
    }(t);
    switch(e.type){
        case "range":
        case "number":
            e.valueAsNumber = n;
            break;
        case "date":
            e.valueAsDate = n;
            break;
        case "checkbox":
            e.checked = n;
            break;
        case "file":
            e.multiple ? e.files = n : e.files = [
                n
            ];
            break;
        default:
            e.value = n;
    }
}
function Le1(e) {
    switch(e.type){
        case "button":
        case "submit":
            return "click";
        case "file":
            return "change";
        default:
            return "input";
    }
}
const mod2 = function() {
    return {
        bind: Me5,
        button: p23,
        checkbox: L19,
        color: J21,
        date: Z21,
        datetime: ee5,
        disposal: qe2,
        email: R17,
        file: se6,
        form: re6,
        formatAuto: g22,
        formatDate: k16,
        formatLocaleAuto: y22,
        formatLocaleNumber: b20,
        formatNumber: w22,
        formatTrim: x18,
        input: je1,
        number: fe5,
        password: U16,
        radio: T15,
        range: de5,
        search: he5,
        searchFilter: $e1,
        select: xe3,
        table: Ne2,
        tel: V18,
        text: H21,
        textarea: ze1,
        toggle: P20,
        url: W18,
        default: null
    };
}();
export { u as CelineModule };
export { mod as htl };
export { mod1 as Plot };
export { mod2 as Inputs };
