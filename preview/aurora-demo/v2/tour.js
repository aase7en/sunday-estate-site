var Yi = { exports: {} }, ll = {}, qi = { exports: {} }, j = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bn = Symbol.for("react.element"), ac = Symbol.for("react.portal"), cc = Symbol.for("react.fragment"), fc = Symbol.for("react.strict_mode"), dc = Symbol.for("react.profiler"), pc = Symbol.for("react.provider"), hc = Symbol.for("react.context"), mc = Symbol.for("react.forward_ref"), vc = Symbol.for("react.suspense"), yc = Symbol.for("react.memo"), gc = Symbol.for("react.lazy"), Do = Symbol.iterator;
function Ac(e) {
  return e === null || typeof e != "object" ? null : (e = Do && e[Do] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ji = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, _i = Object.assign, bi = {};
function an(e, t, n) {
  this.props = e, this.context = t, this.refs = bi, this.updater = n || Ji;
}
an.prototype.isReactComponent = {};
an.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
an.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function $i() {
}
$i.prototype = an.prototype;
function Hu(e, t, n) {
  this.props = e, this.context = t, this.refs = bi, this.updater = n || Ji;
}
var Wu = Hu.prototype = new $i();
Wu.constructor = Hu;
_i(Wu, an.prototype);
Wu.isPureReactComponent = !0;
var Io = Array.isArray, es = Object.prototype.hasOwnProperty, Gu = { current: null }, ts = { key: !0, ref: !0, __self: !0, __source: !0 };
function ns(e, t, n) {
  var r, l = {}, u = null, o = null;
  if (t != null) for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (u = "" + t.key), t) es.call(t, r) && !ts.hasOwnProperty(r) && (l[r] = t[r]);
  var i = arguments.length - 2;
  if (i === 1) l.children = n;
  else if (1 < i) {
    for (var s = Array(i), f = 0; f < i; f++) s[f] = arguments[f + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in i = e.defaultProps, i) l[r] === void 0 && (l[r] = i[r]);
  return { $$typeof: bn, type: e, key: u, ref: o, props: l, _owner: Gu.current };
}
function wc(e, t) {
  return { $$typeof: bn, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Zu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === bn;
}
function kc(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Oo = /\/+/g;
function Sl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? kc("" + e.key) : t.toString(36);
}
function Sr(e, t, n, r, l) {
  var u = typeof e;
  (u === "undefined" || u === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else switch (u) {
    case "string":
    case "number":
      o = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case bn:
        case ac:
          o = !0;
      }
  }
  if (o) return o = e, l = l(o), e = r === "" ? "." + Sl(o, 0) : r, Io(l) ? (n = "", e != null && (n = e.replace(Oo, "$&/") + "/"), Sr(l, t, n, "", function(f) {
    return f;
  })) : l != null && (Zu(l) && (l = wc(l, n + (!l.key || o && o.key === l.key ? "" : ("" + l.key).replace(Oo, "$&/") + "/") + e)), t.push(l)), 1;
  if (o = 0, r = r === "" ? "." : r + ":", Io(e)) for (var i = 0; i < e.length; i++) {
    u = e[i];
    var s = r + Sl(u, i);
    o += Sr(u, t, n, s, l);
  }
  else if (s = Ac(e), typeof s == "function") for (e = s.call(e), i = 0; !(u = e.next()).done; ) u = u.value, s = r + Sl(u, i++), o += Sr(u, t, n, s, l);
  else if (u === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return o;
}
function ur(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return Sr(e, r, "", "", function(u) {
    return t.call(n, u, l++);
  }), r;
}
function Sc(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ae = { current: null }, Cr = { transition: null }, Cc = { ReactCurrentDispatcher: ae, ReactCurrentBatchConfig: Cr, ReactCurrentOwner: Gu };
function rs() {
  throw Error("act(...) is not supported in production builds of React.");
}
j.Children = { map: ur, forEach: function(e, t, n) {
  ur(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return ur(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return ur(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Zu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
j.Component = an;
j.Fragment = cc;
j.Profiler = dc;
j.PureComponent = Hu;
j.StrictMode = fc;
j.Suspense = vc;
j.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cc;
j.act = rs;
j.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = _i({}, e.props), l = e.key, u = e.ref, o = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (u = t.ref, o = Gu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
    for (s in t) es.call(t, s) && !ts.hasOwnProperty(s) && (r[s] = t[s] === void 0 && i !== void 0 ? i[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    i = Array(s);
    for (var f = 0; f < s; f++) i[f] = arguments[f + 2];
    r.children = i;
  }
  return { $$typeof: bn, type: e.type, key: l, ref: u, props: r, _owner: o };
};
j.createContext = function(e) {
  return e = { $$typeof: hc, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: pc, _context: e }, e.Consumer = e;
};
j.createElement = ns;
j.createFactory = function(e) {
  var t = ns.bind(null, e);
  return t.type = e, t;
};
j.createRef = function() {
  return { current: null };
};
j.forwardRef = function(e) {
  return { $$typeof: mc, render: e };
};
j.isValidElement = Zu;
j.lazy = function(e) {
  return { $$typeof: gc, _payload: { _status: -1, _result: e }, _init: Sc };
};
j.memo = function(e, t) {
  return { $$typeof: yc, type: e, compare: t === void 0 ? null : t };
};
j.startTransition = function(e) {
  var t = Cr.transition;
  Cr.transition = {};
  try {
    e();
  } finally {
    Cr.transition = t;
  }
};
j.unstable_act = rs;
j.useCallback = function(e, t) {
  return ae.current.useCallback(e, t);
};
j.useContext = function(e) {
  return ae.current.useContext(e);
};
j.useDebugValue = function() {
};
j.useDeferredValue = function(e) {
  return ae.current.useDeferredValue(e);
};
j.useEffect = function(e, t) {
  return ae.current.useEffect(e, t);
};
j.useId = function() {
  return ae.current.useId();
};
j.useImperativeHandle = function(e, t, n) {
  return ae.current.useImperativeHandle(e, t, n);
};
j.useInsertionEffect = function(e, t) {
  return ae.current.useInsertionEffect(e, t);
};
j.useLayoutEffect = function(e, t) {
  return ae.current.useLayoutEffect(e, t);
};
j.useMemo = function(e, t) {
  return ae.current.useMemo(e, t);
};
j.useReducer = function(e, t, n) {
  return ae.current.useReducer(e, t, n);
};
j.useRef = function(e) {
  return ae.current.useRef(e);
};
j.useState = function(e) {
  return ae.current.useState(e);
};
j.useSyncExternalStore = function(e, t, n) {
  return ae.current.useSyncExternalStore(e, t, n);
};
j.useTransition = function() {
  return ae.current.useTransition();
};
j.version = "18.3.1";
qi.exports = j;
var _ = qi.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ec = _, xc = Symbol.for("react.element"), Nc = Symbol.for("react.fragment"), Tc = Object.prototype.hasOwnProperty, zc = Ec.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Lc = { key: !0, ref: !0, __self: !0, __source: !0 };
function ls(e, t, n) {
  var r, l = {}, u = null, o = null;
  n !== void 0 && (u = "" + n), t.key !== void 0 && (u = "" + t.key), t.ref !== void 0 && (o = t.ref);
  for (r in t) Tc.call(t, r) && !Lc.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: xc, type: e, key: u, ref: o, props: l, _owner: zc.current };
}
ll.Fragment = Nc;
ll.jsx = ls;
ll.jsxs = ls;
Yi.exports = ll;
var Z = Yi.exports, us = { exports: {} }, we = {}, os = { exports: {} }, is = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(S, L) {
    var P = S.length;
    S.push(L);
    e: for (; 0 < P; ) {
      var V = P - 1 >>> 1, J = S[V];
      if (0 < l(J, L)) S[V] = L, S[P] = J, P = V;
      else break e;
    }
  }
  function n(S) {
    return S.length === 0 ? null : S[0];
  }
  function r(S) {
    if (S.length === 0) return null;
    var L = S[0], P = S.pop();
    if (P !== L) {
      S[0] = P;
      e: for (var V = 0, J = S.length, rr = J >>> 1; V < rr; ) {
        var At = 2 * (V + 1) - 1, kl = S[At], wt = At + 1, lr = S[wt];
        if (0 > l(kl, P)) wt < J && 0 > l(lr, kl) ? (S[V] = lr, S[wt] = P, V = wt) : (S[V] = kl, S[At] = P, V = At);
        else if (wt < J && 0 > l(lr, P)) S[V] = lr, S[wt] = P, V = wt;
        else break e;
      }
    }
    return L;
  }
  function l(S, L) {
    var P = S.sortIndex - L.sortIndex;
    return P !== 0 ? P : S.id - L.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var u = performance;
    e.unstable_now = function() {
      return u.now();
    };
  } else {
    var o = Date, i = o.now();
    e.unstable_now = function() {
      return o.now() - i;
    };
  }
  var s = [], f = [], m = 1, h = null, p = 3, g = !1, A = !1, w = !1, F = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function c(S) {
    for (var L = n(f); L !== null; ) {
      if (L.callback === null) r(f);
      else if (L.startTime <= S) r(f), L.sortIndex = L.expirationTime, t(s, L);
      else break;
      L = n(f);
    }
  }
  function v(S) {
    if (w = !1, c(S), !A) if (n(s) !== null) A = !0, pn(k);
    else {
      var L = n(f);
      L !== null && be(v, L.startTime - S);
    }
  }
  function k(S, L) {
    A = !1, w && (w = !1, d(N), N = -1), g = !0;
    var P = p;
    try {
      for (c(L), h = n(s); h !== null && (!(h.expirationTime > L) || S && !X()); ) {
        var V = h.callback;
        if (typeof V == "function") {
          h.callback = null, p = h.priorityLevel;
          var J = V(h.expirationTime <= L);
          L = e.unstable_now(), typeof J == "function" ? h.callback = J : h === n(s) && r(s), c(L);
        } else r(s);
        h = n(s);
      }
      if (h !== null) var rr = !0;
      else {
        var At = n(f);
        At !== null && be(v, At.startTime - L), rr = !1;
      }
      return rr;
    } finally {
      h = null, p = P, g = !1;
    }
  }
  var E = !1, x = null, N = -1, T = 5, z = -1;
  function X() {
    return !(e.unstable_now() - z < T);
  }
  function He() {
    if (x !== null) {
      var S = e.unstable_now();
      z = S;
      var L = !0;
      try {
        L = x(!0, S);
      } finally {
        L ? _e() : (E = !1, x = null);
      }
    } else E = !1;
  }
  var _e;
  if (typeof a == "function") _e = function() {
    a(He);
  };
  else if (typeof MessageChannel < "u") {
    var dn = new MessageChannel(), wl = dn.port2;
    dn.port1.onmessage = He, _e = function() {
      wl.postMessage(null);
    };
  } else _e = function() {
    F(He, 0);
  };
  function pn(S) {
    x = S, E || (E = !0, _e());
  }
  function be(S, L) {
    N = F(function() {
      S(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(S) {
    S.callback = null;
  }, e.unstable_continueExecution = function() {
    A || g || (A = !0, pn(k));
  }, e.unstable_forceFrameRate = function(S) {
    0 > S || 125 < S ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : T = 0 < S ? Math.floor(1e3 / S) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(S) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var L = 3;
        break;
      default:
        L = p;
    }
    var P = p;
    p = L;
    try {
      return S();
    } finally {
      p = P;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(S, L) {
    switch (S) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        S = 3;
    }
    var P = p;
    p = S;
    try {
      return L();
    } finally {
      p = P;
    }
  }, e.unstable_scheduleCallback = function(S, L, P) {
    var V = e.unstable_now();
    switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? V + P : V) : P = V, S) {
      case 1:
        var J = -1;
        break;
      case 2:
        J = 250;
        break;
      case 5:
        J = 1073741823;
        break;
      case 4:
        J = 1e4;
        break;
      default:
        J = 5e3;
    }
    return J = P + J, S = { id: m++, callback: L, priorityLevel: S, startTime: P, expirationTime: J, sortIndex: -1 }, P > V ? (S.sortIndex = P, t(f, S), n(s) === null && S === n(f) && (w ? (d(N), N = -1) : w = !0, be(v, P - V))) : (S.sortIndex = J, t(s, S), A || g || (A = !0, pn(k))), S;
  }, e.unstable_shouldYield = X, e.unstable_wrapCallback = function(S) {
    var L = p;
    return function() {
      var P = p;
      p = L;
      try {
        return S.apply(this, arguments);
      } finally {
        p = P;
      }
    };
  };
})(is);
os.exports = is;
var Pc = os.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jc = _, Ae = Pc;
function y(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var ss = /* @__PURE__ */ new Set(), Dn = {};
function Mt(e, t) {
  tn(e, t), tn(e + "Capture", t);
}
function tn(e, t) {
  for (Dn[e] = t, e = 0; e < t.length; e++) ss.add(t[e]);
}
var Xe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Yl = Object.prototype.hasOwnProperty, Fc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Vo = {}, Uo = {};
function Mc(e) {
  return Yl.call(Uo, e) ? !0 : Yl.call(Vo, e) ? !1 : Fc.test(e) ? Uo[e] = !0 : (Vo[e] = !0, !1);
}
function Rc(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Dc(e, t, n, r) {
  if (t === null || typeof t > "u" || Rc(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function ce(e, t, n, r, l, u, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = o;
}
var ne = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ne[e] = new ce(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ne[t] = new ce(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ne[e] = new ce(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ne[e] = new ce(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ne[e] = new ce(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ne[e] = new ce(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ne[e] = new ce(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ne[e] = new ce(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ne[e] = new ce(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Bu = /[\-:]([a-z])/g;
function Qu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Bu,
    Qu
  );
  ne[t] = new ce(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Bu, Qu);
  ne[t] = new ce(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Bu, Qu);
  ne[t] = new ce(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ne[e] = new ce(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ne.xlinkHref = new ce("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ne[e] = new ce(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Xu(e, t, n, r) {
  var l = ne.hasOwnProperty(t) ? ne[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Dc(t, n, l, r) && (n = null), r || l === null ? Mc(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Je = jc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, or = Symbol.for("react.element"), Ot = Symbol.for("react.portal"), Vt = Symbol.for("react.fragment"), Ku = Symbol.for("react.strict_mode"), ql = Symbol.for("react.profiler"), as = Symbol.for("react.provider"), cs = Symbol.for("react.context"), Yu = Symbol.for("react.forward_ref"), Jl = Symbol.for("react.suspense"), _l = Symbol.for("react.suspense_list"), qu = Symbol.for("react.memo"), et = Symbol.for("react.lazy"), fs = Symbol.for("react.offscreen"), Ho = Symbol.iterator;
function hn(e) {
  return e === null || typeof e != "object" ? null : (e = Ho && e[Ho] || e["@@iterator"], typeof e == "function" ? e : null);
}
var G = Object.assign, Cl;
function Sn(e) {
  if (Cl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Cl = t && t[1] || "";
  }
  return `
` + Cl + e;
}
var El = !1;
function xl(e, t) {
  if (!e || El) return "";
  El = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (f) {
        var r = f;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (f) {
        r = f;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (f) {
        r = f;
      }
      e();
    }
  } catch (f) {
    if (f && r && typeof f.stack == "string") {
      for (var l = f.stack.split(`
`), u = r.stack.split(`
`), o = l.length - 1, i = u.length - 1; 1 <= o && 0 <= i && l[o] !== u[i]; ) i--;
      for (; 1 <= o && 0 <= i; o--, i--) if (l[o] !== u[i]) {
        if (o !== 1 || i !== 1)
          do
            if (o--, i--, 0 > i || l[o] !== u[i]) {
              var s = `
` + l[o].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= o && 0 <= i);
        break;
      }
    }
  } finally {
    El = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Sn(e) : "";
}
function Ic(e) {
  switch (e.tag) {
    case 5:
      return Sn(e.type);
    case 16:
      return Sn("Lazy");
    case 13:
      return Sn("Suspense");
    case 19:
      return Sn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = xl(e.type, !1), e;
    case 11:
      return e = xl(e.type.render, !1), e;
    case 1:
      return e = xl(e.type, !0), e;
    default:
      return "";
  }
}
function bl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Vt:
      return "Fragment";
    case Ot:
      return "Portal";
    case ql:
      return "Profiler";
    case Ku:
      return "StrictMode";
    case Jl:
      return "Suspense";
    case _l:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case cs:
      return (e.displayName || "Context") + ".Consumer";
    case as:
      return (e._context.displayName || "Context") + ".Provider";
    case Yu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case qu:
      return t = e.displayName || null, t !== null ? t : bl(e.type) || "Memo";
    case et:
      t = e._payload, e = e._init;
      try {
        return bl(e(t));
      } catch {
      }
  }
  return null;
}
function Oc(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return bl(t);
    case 8:
      return t === Ku ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function ht(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function ds(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Vc(e) {
  var t = ds(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, u = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return l.call(this);
    }, set: function(o) {
      r = "" + o, u.call(this, o);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(o) {
      r = "" + o;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function ir(e) {
  e._valueTracker || (e._valueTracker = Vc(e));
}
function ps(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = ds(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Rr(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function $l(e, t) {
  var n = t.checked;
  return G({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Wo(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = ht(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function hs(e, t) {
  t = t.checked, t != null && Xu(e, "checked", t, !1);
}
function eu(e, t) {
  hs(e, t);
  var n = ht(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? tu(e, t.type, n) : t.hasOwnProperty("defaultValue") && tu(e, t.type, ht(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Go(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function tu(e, t, n) {
  (t !== "number" || Rr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Cn = Array.isArray;
function qt(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + ht(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function nu(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(y(91));
  return G({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Zo(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(y(92));
      if (Cn(n)) {
        if (1 < n.length) throw Error(y(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: ht(n) };
}
function ms(e, t) {
  var n = ht(t.value), r = ht(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Bo(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function vs(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ru(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? vs(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var sr, ys = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (sr = sr || document.createElement("div"), sr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = sr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function In(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Nn = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Uc = ["Webkit", "ms", "Moz", "O"];
Object.keys(Nn).forEach(function(e) {
  Uc.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Nn[t] = Nn[e];
  });
});
function gs(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Nn.hasOwnProperty(e) && Nn[e] ? ("" + t).trim() : t + "px";
}
function As(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = gs(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var Hc = G({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function lu(e, t) {
  if (t) {
    if (Hc[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(y(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(y(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(y(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(y(62));
  }
}
function uu(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var ou = null;
function Ju(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var iu = null, Jt = null, _t = null;
function Qo(e) {
  if (e = tr(e)) {
    if (typeof iu != "function") throw Error(y(280));
    var t = e.stateNode;
    t && (t = al(t), iu(e.stateNode, e.type, t));
  }
}
function ws(e) {
  Jt ? _t ? _t.push(e) : _t = [e] : Jt = e;
}
function ks() {
  if (Jt) {
    var e = Jt, t = _t;
    if (_t = Jt = null, Qo(e), t) for (e = 0; e < t.length; e++) Qo(t[e]);
  }
}
function Ss(e, t) {
  return e(t);
}
function Cs() {
}
var Nl = !1;
function Es(e, t, n) {
  if (Nl) return e(t, n);
  Nl = !0;
  try {
    return Ss(e, t, n);
  } finally {
    Nl = !1, (Jt !== null || _t !== null) && (Cs(), ks());
  }
}
function On(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = al(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(y(231, t, typeof n));
  return n;
}
var su = !1;
if (Xe) try {
  var mn = {};
  Object.defineProperty(mn, "passive", { get: function() {
    su = !0;
  } }), window.addEventListener("test", mn, mn), window.removeEventListener("test", mn, mn);
} catch {
  su = !1;
}
function Wc(e, t, n, r, l, u, o, i, s) {
  var f = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, f);
  } catch (m) {
    this.onError(m);
  }
}
var Tn = !1, Dr = null, Ir = !1, au = null, Gc = { onError: function(e) {
  Tn = !0, Dr = e;
} };
function Zc(e, t, n, r, l, u, o, i, s) {
  Tn = !1, Dr = null, Wc.apply(Gc, arguments);
}
function Bc(e, t, n, r, l, u, o, i, s) {
  if (Zc.apply(this, arguments), Tn) {
    if (Tn) {
      var f = Dr;
      Tn = !1, Dr = null;
    } else throw Error(y(198));
    Ir || (Ir = !0, au = f);
  }
}
function Rt(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function xs(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Xo(e) {
  if (Rt(e) !== e) throw Error(y(188));
}
function Qc(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Rt(e), t === null) throw Error(y(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var u = l.alternate;
    if (u === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === u.child) {
      for (u = l.child; u; ) {
        if (u === n) return Xo(l), e;
        if (u === r) return Xo(l), t;
        u = u.sibling;
      }
      throw Error(y(188));
    }
    if (n.return !== r.return) n = l, r = u;
    else {
      for (var o = !1, i = l.child; i; ) {
        if (i === n) {
          o = !0, n = l, r = u;
          break;
        }
        if (i === r) {
          o = !0, r = l, n = u;
          break;
        }
        i = i.sibling;
      }
      if (!o) {
        for (i = u.child; i; ) {
          if (i === n) {
            o = !0, n = u, r = l;
            break;
          }
          if (i === r) {
            o = !0, r = u, n = l;
            break;
          }
          i = i.sibling;
        }
        if (!o) throw Error(y(189));
      }
    }
    if (n.alternate !== r) throw Error(y(190));
  }
  if (n.tag !== 3) throw Error(y(188));
  return n.stateNode.current === n ? e : t;
}
function Ns(e) {
  return e = Qc(e), e !== null ? Ts(e) : null;
}
function Ts(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Ts(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var zs = Ae.unstable_scheduleCallback, Ko = Ae.unstable_cancelCallback, Xc = Ae.unstable_shouldYield, Kc = Ae.unstable_requestPaint, Q = Ae.unstable_now, Yc = Ae.unstable_getCurrentPriorityLevel, _u = Ae.unstable_ImmediatePriority, Ls = Ae.unstable_UserBlockingPriority, Or = Ae.unstable_NormalPriority, qc = Ae.unstable_LowPriority, Ps = Ae.unstable_IdlePriority, ul = null, Ve = null;
function Jc(e) {
  if (Ve && typeof Ve.onCommitFiberRoot == "function") try {
    Ve.onCommitFiberRoot(ul, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Fe = Math.clz32 ? Math.clz32 : $c, _c = Math.log, bc = Math.LN2;
function $c(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (_c(e) / bc | 0) | 0;
}
var ar = 64, cr = 4194304;
function En(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Vr(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, u = e.pingedLanes, o = n & 268435455;
  if (o !== 0) {
    var i = o & ~l;
    i !== 0 ? r = En(i) : (u &= o, u !== 0 && (r = En(u)));
  } else o = n & ~l, o !== 0 ? r = En(o) : u !== 0 && (r = En(u));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Fe(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function ef(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function tf(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
    var o = 31 - Fe(u), i = 1 << o, s = l[o];
    s === -1 ? (!(i & n) || i & r) && (l[o] = ef(i, t)) : s <= t && (e.expiredLanes |= i), u &= ~i;
  }
}
function cu(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function js() {
  var e = ar;
  return ar <<= 1, !(ar & 4194240) && (ar = 64), e;
}
function Tl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function $n(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Fe(t), e[t] = n;
}
function nf(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Fe(n), u = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~u;
  }
}
function bu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Fe(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var R = 0;
function Fs(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Ms, $u, Rs, Ds, Is, fu = !1, fr = [], ot = null, it = null, st = null, Vn = /* @__PURE__ */ new Map(), Un = /* @__PURE__ */ new Map(), nt = [], rf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Yo(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      ot = null;
      break;
    case "dragenter":
    case "dragleave":
      it = null;
      break;
    case "mouseover":
    case "mouseout":
      st = null;
      break;
    case "pointerover":
    case "pointerout":
      Vn.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Un.delete(t.pointerId);
  }
}
function vn(e, t, n, r, l, u) {
  return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: u, targetContainers: [l] }, t !== null && (t = tr(t), t !== null && $u(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function lf(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return ot = vn(ot, e, t, n, r, l), !0;
    case "dragenter":
      return it = vn(it, e, t, n, r, l), !0;
    case "mouseover":
      return st = vn(st, e, t, n, r, l), !0;
    case "pointerover":
      var u = l.pointerId;
      return Vn.set(u, vn(Vn.get(u) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return u = l.pointerId, Un.set(u, vn(Un.get(u) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Os(e) {
  var t = Ct(e.target);
  if (t !== null) {
    var n = Rt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = xs(n), t !== null) {
          e.blockedOn = t, Is(e.priority, function() {
            Rs(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Er(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = du(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ou = r, n.target.dispatchEvent(r), ou = null;
    } else return t = tr(n), t !== null && $u(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function qo(e, t, n) {
  Er(e) && n.delete(t);
}
function uf() {
  fu = !1, ot !== null && Er(ot) && (ot = null), it !== null && Er(it) && (it = null), st !== null && Er(st) && (st = null), Vn.forEach(qo), Un.forEach(qo);
}
function yn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, fu || (fu = !0, Ae.unstable_scheduleCallback(Ae.unstable_NormalPriority, uf)));
}
function Hn(e) {
  function t(l) {
    return yn(l, e);
  }
  if (0 < fr.length) {
    yn(fr[0], e);
    for (var n = 1; n < fr.length; n++) {
      var r = fr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (ot !== null && yn(ot, e), it !== null && yn(it, e), st !== null && yn(st, e), Vn.forEach(t), Un.forEach(t), n = 0; n < nt.length; n++) r = nt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < nt.length && (n = nt[0], n.blockedOn === null); ) Os(n), n.blockedOn === null && nt.shift();
}
var bt = Je.ReactCurrentBatchConfig, Ur = !0;
function of(e, t, n, r) {
  var l = R, u = bt.transition;
  bt.transition = null;
  try {
    R = 1, eo(e, t, n, r);
  } finally {
    R = l, bt.transition = u;
  }
}
function sf(e, t, n, r) {
  var l = R, u = bt.transition;
  bt.transition = null;
  try {
    R = 4, eo(e, t, n, r);
  } finally {
    R = l, bt.transition = u;
  }
}
function eo(e, t, n, r) {
  if (Ur) {
    var l = du(e, t, n, r);
    if (l === null) Ol(e, t, r, Hr, n), Yo(e, r);
    else if (lf(l, e, t, n, r)) r.stopPropagation();
    else if (Yo(e, r), t & 4 && -1 < rf.indexOf(e)) {
      for (; l !== null; ) {
        var u = tr(l);
        if (u !== null && Ms(u), u = du(e, t, n, r), u === null && Ol(e, t, r, Hr, n), u === l) break;
        l = u;
      }
      l !== null && r.stopPropagation();
    } else Ol(e, t, r, null, n);
  }
}
var Hr = null;
function du(e, t, n, r) {
  if (Hr = null, e = Ju(r), e = Ct(e), e !== null) if (t = Rt(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = xs(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Hr = e, null;
}
function Vs(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Yc()) {
        case _u:
          return 1;
        case Ls:
          return 4;
        case Or:
        case qc:
          return 16;
        case Ps:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var lt = null, to = null, xr = null;
function Us() {
  if (xr) return xr;
  var e, t = to, n = t.length, r, l = "value" in lt ? lt.value : lt.textContent, u = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === l[u - r]; r++) ;
  return xr = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Nr(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function dr() {
  return !0;
}
function Jo() {
  return !1;
}
function ke(e) {
  function t(n, r, l, u, o) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = u, this.target = o, this.currentTarget = null;
    for (var i in e) e.hasOwnProperty(i) && (n = e[i], this[i] = n ? n(u) : u[i]);
    return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? dr : Jo, this.isPropagationStopped = Jo, this;
  }
  return G(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = dr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = dr);
  }, persist: function() {
  }, isPersistent: dr }), t;
}
var cn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, no = ke(cn), er = G({}, cn, { view: 0, detail: 0 }), af = ke(er), zl, Ll, gn, ol = G({}, er, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ro, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== gn && (gn && e.type === "mousemove" ? (zl = e.screenX - gn.screenX, Ll = e.screenY - gn.screenY) : Ll = zl = 0, gn = e), zl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ll;
} }), _o = ke(ol), cf = G({}, ol, { dataTransfer: 0 }), ff = ke(cf), df = G({}, er, { relatedTarget: 0 }), Pl = ke(df), pf = G({}, cn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), hf = ke(pf), mf = G({}, cn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), vf = ke(mf), yf = G({}, cn, { data: 0 }), bo = ke(yf), gf = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Af = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, wf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function kf(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = wf[e]) ? !!t[e] : !1;
}
function ro() {
  return kf;
}
var Sf = G({}, er, { key: function(e) {
  if (e.key) {
    var t = gf[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Nr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Af[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ro, charCode: function(e) {
  return e.type === "keypress" ? Nr(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Nr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Cf = ke(Sf), Ef = G({}, ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), $o = ke(Ef), xf = G({}, er, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ro }), Nf = ke(xf), Tf = G({}, cn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zf = ke(Tf), Lf = G({}, ol, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Pf = ke(Lf), jf = [9, 13, 27, 32], lo = Xe && "CompositionEvent" in window, zn = null;
Xe && "documentMode" in document && (zn = document.documentMode);
var Ff = Xe && "TextEvent" in window && !zn, Hs = Xe && (!lo || zn && 8 < zn && 11 >= zn), ei = " ", ti = !1;
function Ws(e, t) {
  switch (e) {
    case "keyup":
      return jf.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Gs(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Ut = !1;
function Mf(e, t) {
  switch (e) {
    case "compositionend":
      return Gs(t);
    case "keypress":
      return t.which !== 32 ? null : (ti = !0, ei);
    case "textInput":
      return e = t.data, e === ei && ti ? null : e;
    default:
      return null;
  }
}
function Rf(e, t) {
  if (Ut) return e === "compositionend" || !lo && Ws(e, t) ? (e = Us(), xr = to = lt = null, Ut = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Hs && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Df = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function ni(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Df[e.type] : t === "textarea";
}
function Zs(e, t, n, r) {
  ws(r), t = Wr(t, "onChange"), 0 < t.length && (n = new no("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Ln = null, Wn = null;
function If(e) {
  ea(e, 0);
}
function il(e) {
  var t = Gt(e);
  if (ps(t)) return e;
}
function Of(e, t) {
  if (e === "change") return t;
}
var Bs = !1;
if (Xe) {
  var jl;
  if (Xe) {
    var Fl = "oninput" in document;
    if (!Fl) {
      var ri = document.createElement("div");
      ri.setAttribute("oninput", "return;"), Fl = typeof ri.oninput == "function";
    }
    jl = Fl;
  } else jl = !1;
  Bs = jl && (!document.documentMode || 9 < document.documentMode);
}
function li() {
  Ln && (Ln.detachEvent("onpropertychange", Qs), Wn = Ln = null);
}
function Qs(e) {
  if (e.propertyName === "value" && il(Wn)) {
    var t = [];
    Zs(t, Wn, e, Ju(e)), Es(If, t);
  }
}
function Vf(e, t, n) {
  e === "focusin" ? (li(), Ln = t, Wn = n, Ln.attachEvent("onpropertychange", Qs)) : e === "focusout" && li();
}
function Uf(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return il(Wn);
}
function Hf(e, t) {
  if (e === "click") return il(t);
}
function Wf(e, t) {
  if (e === "input" || e === "change") return il(t);
}
function Gf(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Re = typeof Object.is == "function" ? Object.is : Gf;
function Gn(e, t) {
  if (Re(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Yl.call(t, l) || !Re(e[l], t[l])) return !1;
  }
  return !0;
}
function ui(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function oi(e, t) {
  var n = ui(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = ui(n);
  }
}
function Xs(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Ks() {
  for (var e = window, t = Rr(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Rr(e.document);
  }
  return t;
}
function uo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Zf(e) {
  var t = Ks(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Xs(n.ownerDocument.documentElement, n)) {
    if (r !== null && uo(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, u = Math.min(r.start, l);
        r = r.end === void 0 ? u : Math.min(r.end, l), !e.extend && u > r && (l = r, r = u, u = l), l = oi(n, u);
        var o = oi(
          n,
          r
        );
        l && o && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), u > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Bf = Xe && "documentMode" in document && 11 >= document.documentMode, Ht = null, pu = null, Pn = null, hu = !1;
function ii(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  hu || Ht == null || Ht !== Rr(r) || (r = Ht, "selectionStart" in r && uo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Pn && Gn(Pn, r) || (Pn = r, r = Wr(pu, "onSelect"), 0 < r.length && (t = new no("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ht)));
}
function pr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Wt = { animationend: pr("Animation", "AnimationEnd"), animationiteration: pr("Animation", "AnimationIteration"), animationstart: pr("Animation", "AnimationStart"), transitionend: pr("Transition", "TransitionEnd") }, Ml = {}, Ys = {};
Xe && (Ys = document.createElement("div").style, "AnimationEvent" in window || (delete Wt.animationend.animation, delete Wt.animationiteration.animation, delete Wt.animationstart.animation), "TransitionEvent" in window || delete Wt.transitionend.transition);
function sl(e) {
  if (Ml[e]) return Ml[e];
  if (!Wt[e]) return e;
  var t = Wt[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ys) return Ml[e] = t[n];
  return e;
}
var qs = sl("animationend"), Js = sl("animationiteration"), _s = sl("animationstart"), bs = sl("transitionend"), $s = /* @__PURE__ */ new Map(), si = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function vt(e, t) {
  $s.set(e, t), Mt(t, [e]);
}
for (var Rl = 0; Rl < si.length; Rl++) {
  var Dl = si[Rl], Qf = Dl.toLowerCase(), Xf = Dl[0].toUpperCase() + Dl.slice(1);
  vt(Qf, "on" + Xf);
}
vt(qs, "onAnimationEnd");
vt(Js, "onAnimationIteration");
vt(_s, "onAnimationStart");
vt("dblclick", "onDoubleClick");
vt("focusin", "onFocus");
vt("focusout", "onBlur");
vt(bs, "onTransitionEnd");
tn("onMouseEnter", ["mouseout", "mouseover"]);
tn("onMouseLeave", ["mouseout", "mouseover"]);
tn("onPointerEnter", ["pointerout", "pointerover"]);
tn("onPointerLeave", ["pointerout", "pointerover"]);
Mt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Mt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Mt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Mt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Mt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Mt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var xn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Kf = new Set("cancel close invalid load scroll toggle".split(" ").concat(xn));
function ai(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Bc(r, t, void 0, e), e.currentTarget = null;
}
function ea(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var u = void 0;
      if (t) for (var o = r.length - 1; 0 <= o; o--) {
        var i = r[o], s = i.instance, f = i.currentTarget;
        if (i = i.listener, s !== u && l.isPropagationStopped()) break e;
        ai(l, i, f), u = s;
      }
      else for (o = 0; o < r.length; o++) {
        if (i = r[o], s = i.instance, f = i.currentTarget, i = i.listener, s !== u && l.isPropagationStopped()) break e;
        ai(l, i, f), u = s;
      }
    }
  }
  if (Ir) throw e = au, Ir = !1, au = null, e;
}
function I(e, t) {
  var n = t[Au];
  n === void 0 && (n = t[Au] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (ta(t, e, 2, !1), n.add(r));
}
function Il(e, t, n) {
  var r = 0;
  t && (r |= 4), ta(n, e, r, t);
}
var hr = "_reactListening" + Math.random().toString(36).slice(2);
function Zn(e) {
  if (!e[hr]) {
    e[hr] = !0, ss.forEach(function(n) {
      n !== "selectionchange" && (Kf.has(n) || Il(n, !1, e), Il(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[hr] || (t[hr] = !0, Il("selectionchange", !1, t));
  }
}
function ta(e, t, n, r) {
  switch (Vs(t)) {
    case 1:
      var l = of;
      break;
    case 4:
      l = sf;
      break;
    default:
      l = eo;
  }
  n = l.bind(null, t, n, e), l = void 0, !su || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Ol(e, t, n, r, l) {
  var u = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var o = r.tag;
    if (o === 3 || o === 4) {
      var i = r.stateNode.containerInfo;
      if (i === l || i.nodeType === 8 && i.parentNode === l) break;
      if (o === 4) for (o = r.return; o !== null; ) {
        var s = o.tag;
        if ((s === 3 || s === 4) && (s = o.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
        o = o.return;
      }
      for (; i !== null; ) {
        if (o = Ct(i), o === null) return;
        if (s = o.tag, s === 5 || s === 6) {
          r = u = o;
          continue e;
        }
        i = i.parentNode;
      }
    }
    r = r.return;
  }
  Es(function() {
    var f = u, m = Ju(n), h = [];
    e: {
      var p = $s.get(e);
      if (p !== void 0) {
        var g = no, A = e;
        switch (e) {
          case "keypress":
            if (Nr(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = Cf;
            break;
          case "focusin":
            A = "focus", g = Pl;
            break;
          case "focusout":
            A = "blur", g = Pl;
            break;
          case "beforeblur":
          case "afterblur":
            g = Pl;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = _o;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = ff;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = Nf;
            break;
          case qs:
          case Js:
          case _s:
            g = hf;
            break;
          case bs:
            g = zf;
            break;
          case "scroll":
            g = af;
            break;
          case "wheel":
            g = Pf;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = vf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = $o;
        }
        var w = (t & 4) !== 0, F = !w && e === "scroll", d = w ? p !== null ? p + "Capture" : null : p;
        w = [];
        for (var a = f, c; a !== null; ) {
          c = a;
          var v = c.stateNode;
          if (c.tag === 5 && v !== null && (c = v, d !== null && (v = On(a, d), v != null && w.push(Bn(a, v, c)))), F) break;
          a = a.return;
        }
        0 < w.length && (p = new g(p, A, null, n, m), h.push({ event: p, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", p && n !== ou && (A = n.relatedTarget || n.fromElement) && (Ct(A) || A[Ke])) break e;
        if ((g || p) && (p = m.window === m ? m : (p = m.ownerDocument) ? p.defaultView || p.parentWindow : window, g ? (A = n.relatedTarget || n.toElement, g = f, A = A ? Ct(A) : null, A !== null && (F = Rt(A), A !== F || A.tag !== 5 && A.tag !== 6) && (A = null)) : (g = null, A = f), g !== A)) {
          if (w = _o, v = "onMouseLeave", d = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (w = $o, v = "onPointerLeave", d = "onPointerEnter", a = "pointer"), F = g == null ? p : Gt(g), c = A == null ? p : Gt(A), p = new w(v, a + "leave", g, n, m), p.target = F, p.relatedTarget = c, v = null, Ct(m) === f && (w = new w(d, a + "enter", A, n, m), w.target = c, w.relatedTarget = F, v = w), F = v, g && A) t: {
            for (w = g, d = A, a = 0, c = w; c; c = Dt(c)) a++;
            for (c = 0, v = d; v; v = Dt(v)) c++;
            for (; 0 < a - c; ) w = Dt(w), a--;
            for (; 0 < c - a; ) d = Dt(d), c--;
            for (; a--; ) {
              if (w === d || d !== null && w === d.alternate) break t;
              w = Dt(w), d = Dt(d);
            }
            w = null;
          }
          else w = null;
          g !== null && ci(h, p, g, w, !1), A !== null && F !== null && ci(h, F, A, w, !0);
        }
      }
      e: {
        if (p = f ? Gt(f) : window, g = p.nodeName && p.nodeName.toLowerCase(), g === "select" || g === "input" && p.type === "file") var k = Of;
        else if (ni(p)) if (Bs) k = Wf;
        else {
          k = Uf;
          var E = Vf;
        }
        else (g = p.nodeName) && g.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (k = Hf);
        if (k && (k = k(e, f))) {
          Zs(h, k, n, m);
          break e;
        }
        E && E(e, p, f), e === "focusout" && (E = p._wrapperState) && E.controlled && p.type === "number" && tu(p, "number", p.value);
      }
      switch (E = f ? Gt(f) : window, e) {
        case "focusin":
          (ni(E) || E.contentEditable === "true") && (Ht = E, pu = f, Pn = null);
          break;
        case "focusout":
          Pn = pu = Ht = null;
          break;
        case "mousedown":
          hu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          hu = !1, ii(h, n, m);
          break;
        case "selectionchange":
          if (Bf) break;
        case "keydown":
        case "keyup":
          ii(h, n, m);
      }
      var x;
      if (lo) e: {
        switch (e) {
          case "compositionstart":
            var N = "onCompositionStart";
            break e;
          case "compositionend":
            N = "onCompositionEnd";
            break e;
          case "compositionupdate":
            N = "onCompositionUpdate";
            break e;
        }
        N = void 0;
      }
      else Ut ? Ws(e, n) && (N = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N && (Hs && n.locale !== "ko" && (Ut || N !== "onCompositionStart" ? N === "onCompositionEnd" && Ut && (x = Us()) : (lt = m, to = "value" in lt ? lt.value : lt.textContent, Ut = !0)), E = Wr(f, N), 0 < E.length && (N = new bo(N, e, null, n, m), h.push({ event: N, listeners: E }), x ? N.data = x : (x = Gs(n), x !== null && (N.data = x)))), (x = Ff ? Mf(e, n) : Rf(e, n)) && (f = Wr(f, "onBeforeInput"), 0 < f.length && (m = new bo("onBeforeInput", "beforeinput", null, n, m), h.push({ event: m, listeners: f }), m.data = x));
    }
    ea(h, t);
  });
}
function Bn(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Wr(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, u = l.stateNode;
    l.tag === 5 && u !== null && (l = u, u = On(e, n), u != null && r.unshift(Bn(e, u, l)), u = On(e, t), u != null && r.push(Bn(e, u, l))), e = e.return;
  }
  return r;
}
function Dt(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function ci(e, t, n, r, l) {
  for (var u = t._reactName, o = []; n !== null && n !== r; ) {
    var i = n, s = i.alternate, f = i.stateNode;
    if (s !== null && s === r) break;
    i.tag === 5 && f !== null && (i = f, l ? (s = On(n, u), s != null && o.unshift(Bn(n, s, i))) : l || (s = On(n, u), s != null && o.push(Bn(n, s, i)))), n = n.return;
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var Yf = /\r\n?/g, qf = /\u0000|\uFFFD/g;
function fi(e) {
  return (typeof e == "string" ? e : "" + e).replace(Yf, `
`).replace(qf, "");
}
function mr(e, t, n) {
  if (t = fi(t), fi(e) !== t && n) throw Error(y(425));
}
function Gr() {
}
var mu = null, vu = null;
function yu(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var gu = typeof setTimeout == "function" ? setTimeout : void 0, Jf = typeof clearTimeout == "function" ? clearTimeout : void 0, di = typeof Promise == "function" ? Promise : void 0, _f = typeof queueMicrotask == "function" ? queueMicrotask : typeof di < "u" ? function(e) {
  return di.resolve(null).then(e).catch(bf);
} : gu;
function bf(e) {
  setTimeout(function() {
    throw e;
  });
}
function Vl(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), Hn(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  Hn(t);
}
function at(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function pi(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var fn = Math.random().toString(36).slice(2), Oe = "__reactFiber$" + fn, Qn = "__reactProps$" + fn, Ke = "__reactContainer$" + fn, Au = "__reactEvents$" + fn, $f = "__reactListeners$" + fn, ed = "__reactHandles$" + fn;
function Ct(e) {
  var t = e[Oe];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ke] || n[Oe]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = pi(e); e !== null; ) {
        if (n = e[Oe]) return n;
        e = pi(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function tr(e) {
  return e = e[Oe] || e[Ke], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Gt(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(y(33));
}
function al(e) {
  return e[Qn] || null;
}
var wu = [], Zt = -1;
function yt(e) {
  return { current: e };
}
function O(e) {
  0 > Zt || (e.current = wu[Zt], wu[Zt] = null, Zt--);
}
function D(e, t) {
  Zt++, wu[Zt] = e.current, e.current = t;
}
var mt = {}, oe = yt(mt), pe = yt(!1), zt = mt;
function nn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return mt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, u;
  for (u in n) l[u] = t[u];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function he(e) {
  return e = e.childContextTypes, e != null;
}
function Zr() {
  O(pe), O(oe);
}
function hi(e, t, n) {
  if (oe.current !== mt) throw Error(y(168));
  D(oe, t), D(pe, n);
}
function na(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(y(108, Oc(e) || "Unknown", l));
  return G({}, n, r);
}
function Br(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || mt, zt = oe.current, D(oe, e), D(pe, pe.current), !0;
}
function mi(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(y(169));
  n ? (e = na(e, t, zt), r.__reactInternalMemoizedMergedChildContext = e, O(pe), O(oe), D(oe, e)) : O(pe), D(pe, n);
}
var Ge = null, cl = !1, Ul = !1;
function ra(e) {
  Ge === null ? Ge = [e] : Ge.push(e);
}
function td(e) {
  cl = !0, ra(e);
}
function gt() {
  if (!Ul && Ge !== null) {
    Ul = !0;
    var e = 0, t = R;
    try {
      var n = Ge;
      for (R = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ge = null, cl = !1;
    } catch (l) {
      throw Ge !== null && (Ge = Ge.slice(e + 1)), zs(_u, gt), l;
    } finally {
      R = t, Ul = !1;
    }
  }
  return null;
}
var Bt = [], Qt = 0, Qr = null, Xr = 0, Se = [], Ce = 0, Lt = null, Ze = 1, Be = "";
function kt(e, t) {
  Bt[Qt++] = Xr, Bt[Qt++] = Qr, Qr = e, Xr = t;
}
function la(e, t, n) {
  Se[Ce++] = Ze, Se[Ce++] = Be, Se[Ce++] = Lt, Lt = e;
  var r = Ze;
  e = Be;
  var l = 32 - Fe(r) - 1;
  r &= ~(1 << l), n += 1;
  var u = 32 - Fe(t) + l;
  if (30 < u) {
    var o = l - l % 5;
    u = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, Ze = 1 << 32 - Fe(t) + l | n << l | r, Be = u + e;
  } else Ze = 1 << u | n << l | r, Be = e;
}
function oo(e) {
  e.return !== null && (kt(e, 1), la(e, 1, 0));
}
function io(e) {
  for (; e === Qr; ) Qr = Bt[--Qt], Bt[Qt] = null, Xr = Bt[--Qt], Bt[Qt] = null;
  for (; e === Lt; ) Lt = Se[--Ce], Se[Ce] = null, Be = Se[--Ce], Se[Ce] = null, Ze = Se[--Ce], Se[Ce] = null;
}
var ge = null, ye = null, U = !1, je = null;
function ua(e, t) {
  var n = Ee(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function vi(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ge = e, ye = at(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ge = e, ye = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Lt !== null ? { id: Ze, overflow: Be } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ee(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, ge = e, ye = null, !0) : !1;
    default:
      return !1;
  }
}
function ku(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Su(e) {
  if (U) {
    var t = ye;
    if (t) {
      var n = t;
      if (!vi(e, t)) {
        if (ku(e)) throw Error(y(418));
        t = at(n.nextSibling);
        var r = ge;
        t && vi(e, t) ? ua(r, n) : (e.flags = e.flags & -4097 | 2, U = !1, ge = e);
      }
    } else {
      if (ku(e)) throw Error(y(418));
      e.flags = e.flags & -4097 | 2, U = !1, ge = e;
    }
  }
}
function yi(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  ge = e;
}
function vr(e) {
  if (e !== ge) return !1;
  if (!U) return yi(e), U = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !yu(e.type, e.memoizedProps)), t && (t = ye)) {
    if (ku(e)) throw oa(), Error(y(418));
    for (; t; ) ua(e, t), t = at(t.nextSibling);
  }
  if (yi(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(y(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              ye = at(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      ye = null;
    }
  } else ye = ge ? at(e.stateNode.nextSibling) : null;
  return !0;
}
function oa() {
  for (var e = ye; e; ) e = at(e.nextSibling);
}
function rn() {
  ye = ge = null, U = !1;
}
function so(e) {
  je === null ? je = [e] : je.push(e);
}
var nd = Je.ReactCurrentBatchConfig;
function An(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(y(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(y(147, e));
      var l = r, u = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(o) {
        var i = l.refs;
        o === null ? delete i[u] : i[u] = o;
      }, t._stringRef = u, t);
    }
    if (typeof e != "string") throw Error(y(284));
    if (!n._owner) throw Error(y(290, e));
  }
  return e;
}
function yr(e, t) {
  throw e = Object.prototype.toString.call(t), Error(y(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function gi(e) {
  var t = e._init;
  return t(e._payload);
}
function ia(e) {
  function t(d, a) {
    if (e) {
      var c = d.deletions;
      c === null ? (d.deletions = [a], d.flags |= 16) : c.push(a);
    }
  }
  function n(d, a) {
    if (!e) return null;
    for (; a !== null; ) t(d, a), a = a.sibling;
    return null;
  }
  function r(d, a) {
    for (d = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? d.set(a.key, a) : d.set(a.index, a), a = a.sibling;
    return d;
  }
  function l(d, a) {
    return d = pt(d, a), d.index = 0, d.sibling = null, d;
  }
  function u(d, a, c) {
    return d.index = c, e ? (c = d.alternate, c !== null ? (c = c.index, c < a ? (d.flags |= 2, a) : c) : (d.flags |= 2, a)) : (d.flags |= 1048576, a);
  }
  function o(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function i(d, a, c, v) {
    return a === null || a.tag !== 6 ? (a = Xl(c, d.mode, v), a.return = d, a) : (a = l(a, c), a.return = d, a);
  }
  function s(d, a, c, v) {
    var k = c.type;
    return k === Vt ? m(d, a, c.props.children, v, c.key) : a !== null && (a.elementType === k || typeof k == "object" && k !== null && k.$$typeof === et && gi(k) === a.type) ? (v = l(a, c.props), v.ref = An(d, a, c), v.return = d, v) : (v = Mr(c.type, c.key, c.props, null, d.mode, v), v.ref = An(d, a, c), v.return = d, v);
  }
  function f(d, a, c, v) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== c.containerInfo || a.stateNode.implementation !== c.implementation ? (a = Kl(c, d.mode, v), a.return = d, a) : (a = l(a, c.children || []), a.return = d, a);
  }
  function m(d, a, c, v, k) {
    return a === null || a.tag !== 7 ? (a = Tt(c, d.mode, v, k), a.return = d, a) : (a = l(a, c), a.return = d, a);
  }
  function h(d, a, c) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = Xl("" + a, d.mode, c), a.return = d, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case or:
          return c = Mr(a.type, a.key, a.props, null, d.mode, c), c.ref = An(d, null, a), c.return = d, c;
        case Ot:
          return a = Kl(a, d.mode, c), a.return = d, a;
        case et:
          var v = a._init;
          return h(d, v(a._payload), c);
      }
      if (Cn(a) || hn(a)) return a = Tt(a, d.mode, c, null), a.return = d, a;
      yr(d, a);
    }
    return null;
  }
  function p(d, a, c, v) {
    var k = a !== null ? a.key : null;
    if (typeof c == "string" && c !== "" || typeof c == "number") return k !== null ? null : i(d, a, "" + c, v);
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case or:
          return c.key === k ? s(d, a, c, v) : null;
        case Ot:
          return c.key === k ? f(d, a, c, v) : null;
        case et:
          return k = c._init, p(
            d,
            a,
            k(c._payload),
            v
          );
      }
      if (Cn(c) || hn(c)) return k !== null ? null : m(d, a, c, v, null);
      yr(d, c);
    }
    return null;
  }
  function g(d, a, c, v, k) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return d = d.get(c) || null, i(a, d, "" + v, k);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case or:
          return d = d.get(v.key === null ? c : v.key) || null, s(a, d, v, k);
        case Ot:
          return d = d.get(v.key === null ? c : v.key) || null, f(a, d, v, k);
        case et:
          var E = v._init;
          return g(d, a, c, E(v._payload), k);
      }
      if (Cn(v) || hn(v)) return d = d.get(c) || null, m(a, d, v, k, null);
      yr(a, v);
    }
    return null;
  }
  function A(d, a, c, v) {
    for (var k = null, E = null, x = a, N = a = 0, T = null; x !== null && N < c.length; N++) {
      x.index > N ? (T = x, x = null) : T = x.sibling;
      var z = p(d, x, c[N], v);
      if (z === null) {
        x === null && (x = T);
        break;
      }
      e && x && z.alternate === null && t(d, x), a = u(z, a, N), E === null ? k = z : E.sibling = z, E = z, x = T;
    }
    if (N === c.length) return n(d, x), U && kt(d, N), k;
    if (x === null) {
      for (; N < c.length; N++) x = h(d, c[N], v), x !== null && (a = u(x, a, N), E === null ? k = x : E.sibling = x, E = x);
      return U && kt(d, N), k;
    }
    for (x = r(d, x); N < c.length; N++) T = g(x, d, N, c[N], v), T !== null && (e && T.alternate !== null && x.delete(T.key === null ? N : T.key), a = u(T, a, N), E === null ? k = T : E.sibling = T, E = T);
    return e && x.forEach(function(X) {
      return t(d, X);
    }), U && kt(d, N), k;
  }
  function w(d, a, c, v) {
    var k = hn(c);
    if (typeof k != "function") throw Error(y(150));
    if (c = k.call(c), c == null) throw Error(y(151));
    for (var E = k = null, x = a, N = a = 0, T = null, z = c.next(); x !== null && !z.done; N++, z = c.next()) {
      x.index > N ? (T = x, x = null) : T = x.sibling;
      var X = p(d, x, z.value, v);
      if (X === null) {
        x === null && (x = T);
        break;
      }
      e && x && X.alternate === null && t(d, x), a = u(X, a, N), E === null ? k = X : E.sibling = X, E = X, x = T;
    }
    if (z.done) return n(
      d,
      x
    ), U && kt(d, N), k;
    if (x === null) {
      for (; !z.done; N++, z = c.next()) z = h(d, z.value, v), z !== null && (a = u(z, a, N), E === null ? k = z : E.sibling = z, E = z);
      return U && kt(d, N), k;
    }
    for (x = r(d, x); !z.done; N++, z = c.next()) z = g(x, d, N, z.value, v), z !== null && (e && z.alternate !== null && x.delete(z.key === null ? N : z.key), a = u(z, a, N), E === null ? k = z : E.sibling = z, E = z);
    return e && x.forEach(function(He) {
      return t(d, He);
    }), U && kt(d, N), k;
  }
  function F(d, a, c, v) {
    if (typeof c == "object" && c !== null && c.type === Vt && c.key === null && (c = c.props.children), typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case or:
          e: {
            for (var k = c.key, E = a; E !== null; ) {
              if (E.key === k) {
                if (k = c.type, k === Vt) {
                  if (E.tag === 7) {
                    n(d, E.sibling), a = l(E, c.props.children), a.return = d, d = a;
                    break e;
                  }
                } else if (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === et && gi(k) === E.type) {
                  n(d, E.sibling), a = l(E, c.props), a.ref = An(d, E, c), a.return = d, d = a;
                  break e;
                }
                n(d, E);
                break;
              } else t(d, E);
              E = E.sibling;
            }
            c.type === Vt ? (a = Tt(c.props.children, d.mode, v, c.key), a.return = d, d = a) : (v = Mr(c.type, c.key, c.props, null, d.mode, v), v.ref = An(d, a, c), v.return = d, d = v);
          }
          return o(d);
        case Ot:
          e: {
            for (E = c.key; a !== null; ) {
              if (a.key === E) if (a.tag === 4 && a.stateNode.containerInfo === c.containerInfo && a.stateNode.implementation === c.implementation) {
                n(d, a.sibling), a = l(a, c.children || []), a.return = d, d = a;
                break e;
              } else {
                n(d, a);
                break;
              }
              else t(d, a);
              a = a.sibling;
            }
            a = Kl(c, d.mode, v), a.return = d, d = a;
          }
          return o(d);
        case et:
          return E = c._init, F(d, a, E(c._payload), v);
      }
      if (Cn(c)) return A(d, a, c, v);
      if (hn(c)) return w(d, a, c, v);
      yr(d, c);
    }
    return typeof c == "string" && c !== "" || typeof c == "number" ? (c = "" + c, a !== null && a.tag === 6 ? (n(d, a.sibling), a = l(a, c), a.return = d, d = a) : (n(d, a), a = Xl(c, d.mode, v), a.return = d, d = a), o(d)) : n(d, a);
  }
  return F;
}
var ln = ia(!0), sa = ia(!1), Kr = yt(null), Yr = null, Xt = null, ao = null;
function co() {
  ao = Xt = Yr = null;
}
function fo(e) {
  var t = Kr.current;
  O(Kr), e._currentValue = t;
}
function Cu(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function $t(e, t) {
  Yr = e, ao = Xt = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (de = !0), e.firstContext = null);
}
function Ne(e) {
  var t = e._currentValue;
  if (ao !== e) if (e = { context: e, memoizedValue: t, next: null }, Xt === null) {
    if (Yr === null) throw Error(y(308));
    Xt = e, Yr.dependencies = { lanes: 0, firstContext: e };
  } else Xt = Xt.next = e;
  return t;
}
var Et = null;
function po(e) {
  Et === null ? Et = [e] : Et.push(e);
}
function aa(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, po(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ye(e, r);
}
function Ye(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var tt = !1;
function ho(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function ca(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Qe(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function ct(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, M & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ye(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, po(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ye(e, n);
}
function Tr(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, bu(e, n);
  }
}
function Ai(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, u = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var o = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        u === null ? l = u = o : u = u.next = o, n = n.next;
      } while (n !== null);
      u === null ? l = u = t : u = u.next = t;
    } else l = u = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: u, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function qr(e, t, n, r) {
  var l = e.updateQueue;
  tt = !1;
  var u = l.firstBaseUpdate, o = l.lastBaseUpdate, i = l.shared.pending;
  if (i !== null) {
    l.shared.pending = null;
    var s = i, f = s.next;
    s.next = null, o === null ? u = f : o.next = f, o = s;
    var m = e.alternate;
    m !== null && (m = m.updateQueue, i = m.lastBaseUpdate, i !== o && (i === null ? m.firstBaseUpdate = f : i.next = f, m.lastBaseUpdate = s));
  }
  if (u !== null) {
    var h = l.baseState;
    o = 0, m = f = s = null, i = u;
    do {
      var p = i.lane, g = i.eventTime;
      if ((r & p) === p) {
        m !== null && (m = m.next = {
          eventTime: g,
          lane: 0,
          tag: i.tag,
          payload: i.payload,
          callback: i.callback,
          next: null
        });
        e: {
          var A = e, w = i;
          switch (p = t, g = n, w.tag) {
            case 1:
              if (A = w.payload, typeof A == "function") {
                h = A.call(g, h, p);
                break e;
              }
              h = A;
              break e;
            case 3:
              A.flags = A.flags & -65537 | 128;
            case 0:
              if (A = w.payload, p = typeof A == "function" ? A.call(g, h, p) : A, p == null) break e;
              h = G({}, h, p);
              break e;
            case 2:
              tt = !0;
          }
        }
        i.callback !== null && i.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [i] : p.push(i));
      } else g = { eventTime: g, lane: p, tag: i.tag, payload: i.payload, callback: i.callback, next: null }, m === null ? (f = m = g, s = h) : m = m.next = g, o |= p;
      if (i = i.next, i === null) {
        if (i = l.shared.pending, i === null) break;
        p = i, i = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (m === null && (s = h), l.baseState = s, l.firstBaseUpdate = f, l.lastBaseUpdate = m, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        o |= l.lane, l = l.next;
      while (l !== t);
    } else u === null && (l.shared.lanes = 0);
    jt |= o, e.lanes = o, e.memoizedState = h;
  }
}
function wi(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(y(191, l));
      l.call(r);
    }
  }
}
var nr = {}, Ue = yt(nr), Xn = yt(nr), Kn = yt(nr);
function xt(e) {
  if (e === nr) throw Error(y(174));
  return e;
}
function mo(e, t) {
  switch (D(Kn, t), D(Xn, e), D(Ue, nr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ru(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ru(t, e);
  }
  O(Ue), D(Ue, t);
}
function un() {
  O(Ue), O(Xn), O(Kn);
}
function fa(e) {
  xt(Kn.current);
  var t = xt(Ue.current), n = ru(t, e.type);
  t !== n && (D(Xn, e), D(Ue, n));
}
function vo(e) {
  Xn.current === e && (O(Ue), O(Xn));
}
var H = yt(0);
function Jr(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Hl = [];
function yo() {
  for (var e = 0; e < Hl.length; e++) Hl[e]._workInProgressVersionPrimary = null;
  Hl.length = 0;
}
var zr = Je.ReactCurrentDispatcher, Wl = Je.ReactCurrentBatchConfig, Pt = 0, W = null, Y = null, b = null, _r = !1, jn = !1, Yn = 0, rd = 0;
function re() {
  throw Error(y(321));
}
function go(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Re(e[n], t[n])) return !1;
  return !0;
}
function Ao(e, t, n, r, l, u) {
  if (Pt = u, W = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zr.current = e === null || e.memoizedState === null ? id : sd, e = n(r, l), jn) {
    u = 0;
    do {
      if (jn = !1, Yn = 0, 25 <= u) throw Error(y(301));
      u += 1, b = Y = null, t.updateQueue = null, zr.current = ad, e = n(r, l);
    } while (jn);
  }
  if (zr.current = br, t = Y !== null && Y.next !== null, Pt = 0, b = Y = W = null, _r = !1, t) throw Error(y(300));
  return e;
}
function wo() {
  var e = Yn !== 0;
  return Yn = 0, e;
}
function Ie() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return b === null ? W.memoizedState = b = e : b = b.next = e, b;
}
function Te() {
  if (Y === null) {
    var e = W.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Y.next;
  var t = b === null ? W.memoizedState : b.next;
  if (t !== null) b = t, Y = e;
  else {
    if (e === null) throw Error(y(310));
    Y = e, e = { memoizedState: Y.memoizedState, baseState: Y.baseState, baseQueue: Y.baseQueue, queue: Y.queue, next: null }, b === null ? W.memoizedState = b = e : b = b.next = e;
  }
  return b;
}
function qn(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Gl(e) {
  var t = Te(), n = t.queue;
  if (n === null) throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = Y, l = r.baseQueue, u = n.pending;
  if (u !== null) {
    if (l !== null) {
      var o = l.next;
      l.next = u.next, u.next = o;
    }
    r.baseQueue = l = u, n.pending = null;
  }
  if (l !== null) {
    u = l.next, r = r.baseState;
    var i = o = null, s = null, f = u;
    do {
      var m = f.lane;
      if ((Pt & m) === m) s !== null && (s = s.next = { lane: 0, action: f.action, hasEagerState: f.hasEagerState, eagerState: f.eagerState, next: null }), r = f.hasEagerState ? f.eagerState : e(r, f.action);
      else {
        var h = {
          lane: m,
          action: f.action,
          hasEagerState: f.hasEagerState,
          eagerState: f.eagerState,
          next: null
        };
        s === null ? (i = s = h, o = r) : s = s.next = h, W.lanes |= m, jt |= m;
      }
      f = f.next;
    } while (f !== null && f !== u);
    s === null ? o = r : s.next = i, Re(r, t.memoizedState) || (de = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      u = l.lane, W.lanes |= u, jt |= u, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Zl(e) {
  var t = Te(), n = t.queue;
  if (n === null) throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, u = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var o = l = l.next;
    do
      u = e(u, o.action), o = o.next;
    while (o !== l);
    Re(u, t.memoizedState) || (de = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
  }
  return [u, r];
}
function da() {
}
function pa(e, t) {
  var n = W, r = Te(), l = t(), u = !Re(r.memoizedState, l);
  if (u && (r.memoizedState = l, de = !0), r = r.queue, ko(va.bind(null, n, r, e), [e]), r.getSnapshot !== t || u || b !== null && b.memoizedState.tag & 1) {
    if (n.flags |= 2048, Jn(9, ma.bind(null, n, r, l, t), void 0, null), $ === null) throw Error(y(349));
    Pt & 30 || ha(n, t, l);
  }
  return l;
}
function ha(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = W.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, W.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ma(e, t, n, r) {
  t.value = n, t.getSnapshot = r, ya(t) && ga(e);
}
function va(e, t, n) {
  return n(function() {
    ya(t) && ga(e);
  });
}
function ya(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Re(e, n);
  } catch {
    return !0;
  }
}
function ga(e) {
  var t = Ye(e, 1);
  t !== null && Me(t, e, 1, -1);
}
function ki(e) {
  var t = Ie();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: qn, lastRenderedState: e }, t.queue = e, e = e.dispatch = od.bind(null, W, e), [t.memoizedState, e];
}
function Jn(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = W.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, W.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Aa() {
  return Te().memoizedState;
}
function Lr(e, t, n, r) {
  var l = Ie();
  W.flags |= e, l.memoizedState = Jn(1 | t, n, void 0, r === void 0 ? null : r);
}
function fl(e, t, n, r) {
  var l = Te();
  r = r === void 0 ? null : r;
  var u = void 0;
  if (Y !== null) {
    var o = Y.memoizedState;
    if (u = o.destroy, r !== null && go(r, o.deps)) {
      l.memoizedState = Jn(t, n, u, r);
      return;
    }
  }
  W.flags |= e, l.memoizedState = Jn(1 | t, n, u, r);
}
function Si(e, t) {
  return Lr(8390656, 8, e, t);
}
function ko(e, t) {
  return fl(2048, 8, e, t);
}
function wa(e, t) {
  return fl(4, 2, e, t);
}
function ka(e, t) {
  return fl(4, 4, e, t);
}
function Sa(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Ca(e, t, n) {
  return n = n != null ? n.concat([e]) : null, fl(4, 4, Sa.bind(null, t, e), n);
}
function So() {
}
function Ea(e, t) {
  var n = Te();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && go(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function xa(e, t) {
  var n = Te();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && go(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Na(e, t, n) {
  return Pt & 21 ? (Re(n, t) || (n = js(), W.lanes |= n, jt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, de = !0), e.memoizedState = n);
}
function ld(e, t) {
  var n = R;
  R = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Wl.transition;
  Wl.transition = {};
  try {
    e(!1), t();
  } finally {
    R = n, Wl.transition = r;
  }
}
function Ta() {
  return Te().memoizedState;
}
function ud(e, t, n) {
  var r = dt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, za(e)) La(t, n);
  else if (n = aa(e, t, n, r), n !== null) {
    var l = se();
    Me(n, e, r, l), Pa(n, t, r);
  }
}
function od(e, t, n) {
  var r = dt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (za(e)) La(t, l);
  else {
    var u = e.alternate;
    if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
      var o = t.lastRenderedState, i = u(o, n);
      if (l.hasEagerState = !0, l.eagerState = i, Re(i, o)) {
        var s = t.interleaved;
        s === null ? (l.next = l, po(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = aa(e, t, l, r), n !== null && (l = se(), Me(n, e, r, l), Pa(n, t, r));
  }
}
function za(e) {
  var t = e.alternate;
  return e === W || t !== null && t === W;
}
function La(e, t) {
  jn = _r = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Pa(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, bu(e, n);
  }
}
var br = { readContext: Ne, useCallback: re, useContext: re, useEffect: re, useImperativeHandle: re, useInsertionEffect: re, useLayoutEffect: re, useMemo: re, useReducer: re, useRef: re, useState: re, useDebugValue: re, useDeferredValue: re, useTransition: re, useMutableSource: re, useSyncExternalStore: re, useId: re, unstable_isNewReconciler: !1 }, id = { readContext: Ne, useCallback: function(e, t) {
  return Ie().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Ne, useEffect: Si, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Lr(
    4194308,
    4,
    Sa.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Lr(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Lr(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Ie();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Ie();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = ud.bind(null, W, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Ie();
  return e = { current: e }, t.memoizedState = e;
}, useState: ki, useDebugValue: So, useDeferredValue: function(e) {
  return Ie().memoizedState = e;
}, useTransition: function() {
  var e = ki(!1), t = e[0];
  return e = ld.bind(null, e[1]), Ie().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = W, l = Ie();
  if (U) {
    if (n === void 0) throw Error(y(407));
    n = n();
  } else {
    if (n = t(), $ === null) throw Error(y(349));
    Pt & 30 || ha(r, t, n);
  }
  l.memoizedState = n;
  var u = { value: n, getSnapshot: t };
  return l.queue = u, Si(va.bind(
    null,
    r,
    u,
    e
  ), [e]), r.flags |= 2048, Jn(9, ma.bind(null, r, u, n, t), void 0, null), n;
}, useId: function() {
  var e = Ie(), t = $.identifierPrefix;
  if (U) {
    var n = Be, r = Ze;
    n = (r & ~(1 << 32 - Fe(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Yn++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = rd++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, sd = {
  readContext: Ne,
  useCallback: Ea,
  useContext: Ne,
  useEffect: ko,
  useImperativeHandle: Ca,
  useInsertionEffect: wa,
  useLayoutEffect: ka,
  useMemo: xa,
  useReducer: Gl,
  useRef: Aa,
  useState: function() {
    return Gl(qn);
  },
  useDebugValue: So,
  useDeferredValue: function(e) {
    var t = Te();
    return Na(t, Y.memoizedState, e);
  },
  useTransition: function() {
    var e = Gl(qn)[0], t = Te().memoizedState;
    return [e, t];
  },
  useMutableSource: da,
  useSyncExternalStore: pa,
  useId: Ta,
  unstable_isNewReconciler: !1
}, ad = { readContext: Ne, useCallback: Ea, useContext: Ne, useEffect: ko, useImperativeHandle: Ca, useInsertionEffect: wa, useLayoutEffect: ka, useMemo: xa, useReducer: Zl, useRef: Aa, useState: function() {
  return Zl(qn);
}, useDebugValue: So, useDeferredValue: function(e) {
  var t = Te();
  return Y === null ? t.memoizedState = e : Na(t, Y.memoizedState, e);
}, useTransition: function() {
  var e = Zl(qn)[0], t = Te().memoizedState;
  return [e, t];
}, useMutableSource: da, useSyncExternalStore: pa, useId: Ta, unstable_isNewReconciler: !1 };
function Le(e, t) {
  if (e && e.defaultProps) {
    t = G({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Eu(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var dl = { isMounted: function(e) {
  return (e = e._reactInternals) ? Rt(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = se(), l = dt(e), u = Qe(r, l);
  u.payload = t, n != null && (u.callback = n), t = ct(e, u, l), t !== null && (Me(t, e, l, r), Tr(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = se(), l = dt(e), u = Qe(r, l);
  u.tag = 1, u.payload = t, n != null && (u.callback = n), t = ct(e, u, l), t !== null && (Me(t, e, l, r), Tr(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = se(), r = dt(e), l = Qe(n, r);
  l.tag = 2, t != null && (l.callback = t), t = ct(e, l, r), t !== null && (Me(t, e, r, n), Tr(t, e, r));
} };
function Ci(e, t, n, r, l, u, o) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, o) : t.prototype && t.prototype.isPureReactComponent ? !Gn(n, r) || !Gn(l, u) : !0;
}
function ja(e, t, n) {
  var r = !1, l = mt, u = t.contextType;
  return typeof u == "object" && u !== null ? u = Ne(u) : (l = he(t) ? zt : oe.current, r = t.contextTypes, u = (r = r != null) ? nn(e, l) : mt), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = dl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
}
function Ei(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && dl.enqueueReplaceState(t, t.state, null);
}
function xu(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, ho(e);
  var u = t.contextType;
  typeof u == "object" && u !== null ? l.context = Ne(u) : (u = he(t) ? zt : oe.current, l.context = nn(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (Eu(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && dl.enqueueReplaceState(l, l.state, null), qr(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function on(e, t) {
  try {
    var n = "", r = t;
    do
      n += Ic(r), r = r.return;
    while (r);
    var l = n;
  } catch (u) {
    l = `
Error generating stack: ` + u.message + `
` + u.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Bl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Nu(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var cd = typeof WeakMap == "function" ? WeakMap : Map;
function Fa(e, t, n) {
  n = Qe(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    el || (el = !0, Iu = r), Nu(e, t);
  }, n;
}
function Ma(e, t, n) {
  n = Qe(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Nu(e, t);
    };
  }
  var u = e.stateNode;
  return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
    Nu(e, t), typeof r != "function" && (ft === null ? ft = /* @__PURE__ */ new Set([this]) : ft.add(this));
    var o = t.stack;
    this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
  }), n;
}
function xi(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new cd();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Ed.bind(null, e, t, n), t.then(e, e));
}
function Ni(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ti(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Qe(-1, 1), t.tag = 2, ct(n, t, 1))), n.lanes |= 1), e);
}
var fd = Je.ReactCurrentOwner, de = !1;
function ie(e, t, n, r) {
  t.child = e === null ? sa(t, null, n, r) : ln(t, e.child, n, r);
}
function zi(e, t, n, r, l) {
  n = n.render;
  var u = t.ref;
  return $t(t, l), r = Ao(e, t, n, r, u, l), n = wo(), e !== null && !de ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, qe(e, t, l)) : (U && n && oo(t), t.flags |= 1, ie(e, t, r, l), t.child);
}
function Li(e, t, n, r, l) {
  if (e === null) {
    var u = n.type;
    return typeof u == "function" && !Po(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Ra(e, t, u, r, l)) : (e = Mr(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (u = e.child, !(e.lanes & l)) {
    var o = u.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Gn, n(o, r) && e.ref === t.ref) return qe(e, t, l);
  }
  return t.flags |= 1, e = pt(u, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Ra(e, t, n, r, l) {
  if (e !== null) {
    var u = e.memoizedProps;
    if (Gn(u, r) && e.ref === t.ref) if (de = !1, t.pendingProps = r = u, (e.lanes & l) !== 0) e.flags & 131072 && (de = !0);
    else return t.lanes = e.lanes, qe(e, t, l);
  }
  return Tu(e, t, n, r, l);
}
function Da(e, t, n) {
  var r = t.pendingProps, l = r.children, u = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, D(Yt, ve), ve |= n;
  else {
    if (!(n & 1073741824)) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, D(Yt, ve), ve |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = u !== null ? u.baseLanes : n, D(Yt, ve), ve |= r;
  }
  else u !== null ? (r = u.baseLanes | n, t.memoizedState = null) : r = n, D(Yt, ve), ve |= r;
  return ie(e, t, l, n), t.child;
}
function Ia(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Tu(e, t, n, r, l) {
  var u = he(n) ? zt : oe.current;
  return u = nn(t, u), $t(t, l), n = Ao(e, t, n, r, u, l), r = wo(), e !== null && !de ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, qe(e, t, l)) : (U && r && oo(t), t.flags |= 1, ie(e, t, n, l), t.child);
}
function Pi(e, t, n, r, l) {
  if (he(n)) {
    var u = !0;
    Br(t);
  } else u = !1;
  if ($t(t, l), t.stateNode === null) Pr(e, t), ja(t, n, r), xu(t, n, r, l), r = !0;
  else if (e === null) {
    var o = t.stateNode, i = t.memoizedProps;
    o.props = i;
    var s = o.context, f = n.contextType;
    typeof f == "object" && f !== null ? f = Ne(f) : (f = he(n) ? zt : oe.current, f = nn(t, f));
    var m = n.getDerivedStateFromProps, h = typeof m == "function" || typeof o.getSnapshotBeforeUpdate == "function";
    h || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (i !== r || s !== f) && Ei(t, o, r, f), tt = !1;
    var p = t.memoizedState;
    o.state = p, qr(t, r, o, l), s = t.memoizedState, i !== r || p !== s || pe.current || tt ? (typeof m == "function" && (Eu(t, n, m, r), s = t.memoizedState), (i = tt || Ci(t, n, i, r, p, s, f)) ? (h || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), o.props = r, o.state = s, o.context = f, r = i) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    o = t.stateNode, ca(e, t), i = t.memoizedProps, f = t.type === t.elementType ? i : Le(t.type, i), o.props = f, h = t.pendingProps, p = o.context, s = n.contextType, typeof s == "object" && s !== null ? s = Ne(s) : (s = he(n) ? zt : oe.current, s = nn(t, s));
    var g = n.getDerivedStateFromProps;
    (m = typeof g == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (i !== h || p !== s) && Ei(t, o, r, s), tt = !1, p = t.memoizedState, o.state = p, qr(t, r, o, l);
    var A = t.memoizedState;
    i !== h || p !== A || pe.current || tt ? (typeof g == "function" && (Eu(t, n, g, r), A = t.memoizedState), (f = tt || Ci(t, n, f, r, p, A, s) || !1) ? (m || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, A, s), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, A, s)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = A), o.props = r, o.state = A, o.context = s, r = f) : (typeof o.componentDidUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return zu(e, t, n, r, u, l);
}
function zu(e, t, n, r, l, u) {
  Ia(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return l && mi(t, n, !1), qe(e, t, u);
  r = t.stateNode, fd.current = t;
  var i = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && o ? (t.child = ln(t, e.child, null, u), t.child = ln(t, null, i, u)) : ie(e, t, i, u), t.memoizedState = r.state, l && mi(t, n, !0), t.child;
}
function Oa(e) {
  var t = e.stateNode;
  t.pendingContext ? hi(e, t.pendingContext, t.pendingContext !== t.context) : t.context && hi(e, t.context, !1), mo(e, t.containerInfo);
}
function ji(e, t, n, r, l) {
  return rn(), so(l), t.flags |= 256, ie(e, t, n, r), t.child;
}
var Lu = { dehydrated: null, treeContext: null, retryLane: 0 };
function Pu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Va(e, t, n) {
  var r = t.pendingProps, l = H.current, u = !1, o = (t.flags & 128) !== 0, i;
  if ((i = o) || (i = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), i ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), D(H, l & 1), e === null)
    return Su(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, u ? (r = t.mode, u = t.child, o = { mode: "hidden", children: o }, !(r & 1) && u !== null ? (u.childLanes = 0, u.pendingProps = o) : u = ml(o, r, 0, null), e = Tt(e, r, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Pu(n), t.memoizedState = Lu, e) : Co(t, o));
  if (l = e.memoizedState, l !== null && (i = l.dehydrated, i !== null)) return dd(e, t, o, r, i, l, n);
  if (u) {
    u = r.fallback, o = t.mode, l = e.child, i = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(o & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = pt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), i !== null ? u = pt(i, u) : (u = Tt(u, o, n, null), u.flags |= 2), u.return = t, r.return = t, r.sibling = u, t.child = r, r = u, u = t.child, o = e.child.memoizedState, o = o === null ? Pu(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, u.memoizedState = o, u.childLanes = e.childLanes & ~n, t.memoizedState = Lu, r;
  }
  return u = e.child, e = u.sibling, r = pt(u, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Co(e, t) {
  return t = ml({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function gr(e, t, n, r) {
  return r !== null && so(r), ln(t, e.child, null, n), e = Co(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function dd(e, t, n, r, l, u, o) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Bl(Error(y(422))), gr(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = r.fallback, l = t.mode, r = ml({ mode: "visible", children: r.children }, l, 0, null), u = Tt(u, l, o, null), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, t.mode & 1 && ln(t, e.child, null, o), t.child.memoizedState = Pu(o), t.memoizedState = Lu, u);
  if (!(t.mode & 1)) return gr(e, t, o, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var i = r.dgst;
    return r = i, u = Error(y(419)), r = Bl(u, r, void 0), gr(e, t, o, r);
  }
  if (i = (o & e.childLanes) !== 0, de || i) {
    if (r = $, r !== null) {
      switch (o & -o) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      l = l & (r.suspendedLanes | o) ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Ye(e, l), Me(r, e, l, -1));
    }
    return Lo(), r = Bl(Error(y(421))), gr(e, t, o, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = xd.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, ye = at(l.nextSibling), ge = t, U = !0, je = null, e !== null && (Se[Ce++] = Ze, Se[Ce++] = Be, Se[Ce++] = Lt, Ze = e.id, Be = e.overflow, Lt = t), t = Co(t, r.children), t.flags |= 4096, t);
}
function Fi(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Cu(e.return, t, n);
}
function Ql(e, t, n, r, l) {
  var u = e.memoizedState;
  u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = r, u.tail = n, u.tailMode = l);
}
function Ua(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, u = r.tail;
  if (ie(e, t, r.children, n), r = H.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Fi(e, n, t);
      else if (e.tag === 19) Fi(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (D(H, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Jr(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Ql(t, !1, l, n, u);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Jr(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Ql(t, !0, n, null, u);
      break;
    case "together":
      Ql(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Pr(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function qe(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), jt |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(y(153));
  if (t.child !== null) {
    for (e = t.child, n = pt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = pt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function pd(e, t, n) {
  switch (t.tag) {
    case 3:
      Oa(t), rn();
      break;
    case 5:
      fa(t);
      break;
    case 1:
      he(t.type) && Br(t);
      break;
    case 4:
      mo(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      D(Kr, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (D(H, H.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Va(e, t, n) : (D(H, H.current & 1), e = qe(e, t, n), e !== null ? e.sibling : null);
      D(H, H.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Ua(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), D(H, H.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Da(e, t, n);
  }
  return qe(e, t, n);
}
var Ha, ju, Wa, Ga;
Ha = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
ju = function() {
};
Wa = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, xt(Ue.current);
    var u = null;
    switch (n) {
      case "input":
        l = $l(e, l), r = $l(e, r), u = [];
        break;
      case "select":
        l = G({}, l, { value: void 0 }), r = G({}, r, { value: void 0 }), u = [];
        break;
      case "textarea":
        l = nu(e, l), r = nu(e, r), u = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Gr);
    }
    lu(n, r);
    var o;
    n = null;
    for (f in l) if (!r.hasOwnProperty(f) && l.hasOwnProperty(f) && l[f] != null) if (f === "style") {
      var i = l[f];
      for (o in i) i.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
    } else f !== "dangerouslySetInnerHTML" && f !== "children" && f !== "suppressContentEditableWarning" && f !== "suppressHydrationWarning" && f !== "autoFocus" && (Dn.hasOwnProperty(f) ? u || (u = []) : (u = u || []).push(f, null));
    for (f in r) {
      var s = r[f];
      if (i = l != null ? l[f] : void 0, r.hasOwnProperty(f) && s !== i && (s != null || i != null)) if (f === "style") if (i) {
        for (o in i) !i.hasOwnProperty(o) || s && s.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
        for (o in s) s.hasOwnProperty(o) && i[o] !== s[o] && (n || (n = {}), n[o] = s[o]);
      } else n || (u || (u = []), u.push(
        f,
        n
      )), n = s;
      else f === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, i = i ? i.__html : void 0, s != null && i !== s && (u = u || []).push(f, s)) : f === "children" ? typeof s != "string" && typeof s != "number" || (u = u || []).push(f, "" + s) : f !== "suppressContentEditableWarning" && f !== "suppressHydrationWarning" && (Dn.hasOwnProperty(f) ? (s != null && f === "onScroll" && I("scroll", e), u || i === s || (u = [])) : (u = u || []).push(f, s));
    }
    n && (u = u || []).push("style", n);
    var f = u;
    (t.updateQueue = f) && (t.flags |= 4);
  }
};
Ga = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function wn(e, t) {
  if (!U) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function le(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function hd(e, t, n) {
  var r = t.pendingProps;
  switch (io(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return le(t), null;
    case 1:
      return he(t.type) && Zr(), le(t), null;
    case 3:
      return r = t.stateNode, un(), O(pe), O(oe), yo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (vr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, je !== null && (Uu(je), je = null))), ju(e, t), le(t), null;
    case 5:
      vo(t);
      var l = xt(Kn.current);
      if (n = t.type, e !== null && t.stateNode != null) Wa(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(y(166));
          return le(t), null;
        }
        if (e = xt(Ue.current), vr(t)) {
          r = t.stateNode, n = t.type;
          var u = t.memoizedProps;
          switch (r[Oe] = t, r[Qn] = u, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              I("cancel", r), I("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              I("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < xn.length; l++) I(xn[l], r);
              break;
            case "source":
              I("error", r);
              break;
            case "img":
            case "image":
            case "link":
              I(
                "error",
                r
              ), I("load", r);
              break;
            case "details":
              I("toggle", r);
              break;
            case "input":
              Wo(r, u), I("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!u.multiple }, I("invalid", r);
              break;
            case "textarea":
              Zo(r, u), I("invalid", r);
          }
          lu(n, u), l = null;
          for (var o in u) if (u.hasOwnProperty(o)) {
            var i = u[o];
            o === "children" ? typeof i == "string" ? r.textContent !== i && (u.suppressHydrationWarning !== !0 && mr(r.textContent, i, e), l = ["children", i]) : typeof i == "number" && r.textContent !== "" + i && (u.suppressHydrationWarning !== !0 && mr(
              r.textContent,
              i,
              e
            ), l = ["children", "" + i]) : Dn.hasOwnProperty(o) && i != null && o === "onScroll" && I("scroll", r);
          }
          switch (n) {
            case "input":
              ir(r), Go(r, u, !0);
              break;
            case "textarea":
              ir(r), Bo(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof u.onClick == "function" && (r.onclick = Gr);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vs(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Oe] = t, e[Qn] = r, Ha(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (o = uu(n, r), n) {
              case "dialog":
                I("cancel", e), I("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                I("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < xn.length; l++) I(xn[l], e);
                l = r;
                break;
              case "source":
                I("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                I(
                  "error",
                  e
                ), I("load", e), l = r;
                break;
              case "details":
                I("toggle", e), l = r;
                break;
              case "input":
                Wo(e, r), l = $l(e, r), I("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = G({}, r, { value: void 0 }), I("invalid", e);
                break;
              case "textarea":
                Zo(e, r), l = nu(e, r), I("invalid", e);
                break;
              default:
                l = r;
            }
            lu(n, l), i = l;
            for (u in i) if (i.hasOwnProperty(u)) {
              var s = i[u];
              u === "style" ? As(e, s) : u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && ys(e, s)) : u === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && In(e, s) : typeof s == "number" && In(e, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Dn.hasOwnProperty(u) ? s != null && u === "onScroll" && I("scroll", e) : s != null && Xu(e, u, s, o));
            }
            switch (n) {
              case "input":
                ir(e), Go(e, r, !1);
                break;
              case "textarea":
                ir(e), Bo(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + ht(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, u = r.value, u != null ? qt(e, !!r.multiple, u, !1) : r.defaultValue != null && qt(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Gr);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return le(t), null;
    case 6:
      if (e && t.stateNode != null) Ga(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(y(166));
        if (n = xt(Kn.current), xt(Ue.current), vr(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Oe] = t, (u = r.nodeValue !== n) && (e = ge, e !== null)) switch (e.tag) {
            case 3:
              mr(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && mr(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          u && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Oe] = t, t.stateNode = r;
      }
      return le(t), null;
    case 13:
      if (O(H), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (U && ye !== null && t.mode & 1 && !(t.flags & 128)) oa(), rn(), t.flags |= 98560, u = !1;
        else if (u = vr(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!u) throw Error(y(318));
            if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(y(317));
            u[Oe] = t;
          } else rn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          le(t), u = !1;
        } else je !== null && (Uu(je), je = null), u = !0;
        if (!u) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || H.current & 1 ? q === 0 && (q = 3) : Lo())), t.updateQueue !== null && (t.flags |= 4), le(t), null);
    case 4:
      return un(), ju(e, t), e === null && Zn(t.stateNode.containerInfo), le(t), null;
    case 10:
      return fo(t.type._context), le(t), null;
    case 17:
      return he(t.type) && Zr(), le(t), null;
    case 19:
      if (O(H), u = t.memoizedState, u === null) return le(t), null;
      if (r = (t.flags & 128) !== 0, o = u.rendering, o === null) if (r) wn(u, !1);
      else {
        if (q !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (o = Jr(e), o !== null) {
            for (t.flags |= 128, wn(u, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) u = n, e = r, u.flags &= 14680066, o = u.alternate, o === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = o.childLanes, u.lanes = o.lanes, u.child = o.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = o.memoizedProps, u.memoizedState = o.memoizedState, u.updateQueue = o.updateQueue, u.type = o.type, e = o.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return D(H, H.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        u.tail !== null && Q() > sn && (t.flags |= 128, r = !0, wn(u, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Jr(o), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), wn(u, !0), u.tail === null && u.tailMode === "hidden" && !o.alternate && !U) return le(t), null;
        } else 2 * Q() - u.renderingStartTime > sn && n !== 1073741824 && (t.flags |= 128, r = !0, wn(u, !1), t.lanes = 4194304);
        u.isBackwards ? (o.sibling = t.child, t.child = o) : (n = u.last, n !== null ? n.sibling = o : t.child = o, u.last = o);
      }
      return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = Q(), t.sibling = null, n = H.current, D(H, r ? n & 1 | 2 : n & 1), t) : (le(t), null);
    case 22:
    case 23:
      return zo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? ve & 1073741824 && (le(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : le(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(y(156, t.tag));
}
function md(e, t) {
  switch (io(t), t.tag) {
    case 1:
      return he(t.type) && Zr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return un(), O(pe), O(oe), yo(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return vo(t), null;
    case 13:
      if (O(H), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(y(340));
        rn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return O(H), null;
    case 4:
      return un(), null;
    case 10:
      return fo(t.type._context), null;
    case 22:
    case 23:
      return zo(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Ar = !1, ue = !1, vd = typeof WeakSet == "function" ? WeakSet : Set, C = null;
function Kt(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    B(e, t, r);
  }
  else n.current = null;
}
function Fu(e, t, n) {
  try {
    n();
  } catch (r) {
    B(e, t, r);
  }
}
var Mi = !1;
function yd(e, t) {
  if (mu = Ur, e = Ks(), uo(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var l = r.anchorOffset, u = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, u.nodeType;
        } catch {
          n = null;
          break e;
        }
        var o = 0, i = -1, s = -1, f = 0, m = 0, h = e, p = null;
        t: for (; ; ) {
          for (var g; h !== n || l !== 0 && h.nodeType !== 3 || (i = o + l), h !== u || r !== 0 && h.nodeType !== 3 || (s = o + r), h.nodeType === 3 && (o += h.nodeValue.length), (g = h.firstChild) !== null; )
            p = h, h = g;
          for (; ; ) {
            if (h === e) break t;
            if (p === n && ++f === l && (i = o), p === u && ++m === r && (s = o), (g = h.nextSibling) !== null) break;
            h = p, p = h.parentNode;
          }
          h = g;
        }
        n = i === -1 || s === -1 ? null : { start: i, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (vu = { focusedElem: e, selectionRange: n }, Ur = !1, C = t; C !== null; ) if (t = C, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, C = e;
  else for (; C !== null; ) {
    t = C;
    try {
      var A = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (A !== null) {
            var w = A.memoizedProps, F = A.memoizedState, d = t.stateNode, a = d.getSnapshotBeforeUpdate(t.elementType === t.type ? w : Le(t.type, w), F);
            d.__reactInternalSnapshotBeforeUpdate = a;
          }
          break;
        case 3:
          var c = t.stateNode.containerInfo;
          c.nodeType === 1 ? c.textContent = "" : c.nodeType === 9 && c.documentElement && c.removeChild(c.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(y(163));
      }
    } catch (v) {
      B(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, C = e;
      break;
    }
    C = t.return;
  }
  return A = Mi, Mi = !1, A;
}
function Fn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var u = l.destroy;
        l.destroy = void 0, u !== void 0 && Fu(t, n, u);
      }
      l = l.next;
    } while (l !== r);
  }
}
function pl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Mu(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Za(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Za(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Oe], delete t[Qn], delete t[Au], delete t[$f], delete t[ed])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Ba(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Ri(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ba(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ru(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Gr));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ru(e, t, n), e = e.sibling; e !== null; ) Ru(e, t, n), e = e.sibling;
}
function Du(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Du(e, t, n), e = e.sibling; e !== null; ) Du(e, t, n), e = e.sibling;
}
var ee = null, Pe = !1;
function $e(e, t, n) {
  for (n = n.child; n !== null; ) Qa(e, t, n), n = n.sibling;
}
function Qa(e, t, n) {
  if (Ve && typeof Ve.onCommitFiberUnmount == "function") try {
    Ve.onCommitFiberUnmount(ul, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      ue || Kt(n, t);
    case 6:
      var r = ee, l = Pe;
      ee = null, $e(e, t, n), ee = r, Pe = l, ee !== null && (Pe ? (e = ee, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ee.removeChild(n.stateNode));
      break;
    case 18:
      ee !== null && (Pe ? (e = ee, n = n.stateNode, e.nodeType === 8 ? Vl(e.parentNode, n) : e.nodeType === 1 && Vl(e, n), Hn(e)) : Vl(ee, n.stateNode));
      break;
    case 4:
      r = ee, l = Pe, ee = n.stateNode.containerInfo, Pe = !0, $e(e, t, n), ee = r, Pe = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!ue && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var u = l, o = u.destroy;
          u = u.tag, o !== void 0 && (u & 2 || u & 4) && Fu(n, t, o), l = l.next;
        } while (l !== r);
      }
      $e(e, t, n);
      break;
    case 1:
      if (!ue && (Kt(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (i) {
        B(n, t, i);
      }
      $e(e, t, n);
      break;
    case 21:
      $e(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (ue = (r = ue) || n.memoizedState !== null, $e(e, t, n), ue = r) : $e(e, t, n);
      break;
    default:
      $e(e, t, n);
  }
}
function Di(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new vd()), t.forEach(function(r) {
      var l = Nd.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function ze(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var u = e, o = t, i = o;
      e: for (; i !== null; ) {
        switch (i.tag) {
          case 5:
            ee = i.stateNode, Pe = !1;
            break e;
          case 3:
            ee = i.stateNode.containerInfo, Pe = !0;
            break e;
          case 4:
            ee = i.stateNode.containerInfo, Pe = !0;
            break e;
        }
        i = i.return;
      }
      if (ee === null) throw Error(y(160));
      Qa(u, o, l), ee = null, Pe = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (f) {
      B(l, t, f);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Xa(t, e), t = t.sibling;
}
function Xa(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ze(t, e), De(e), r & 4) {
        try {
          Fn(3, e, e.return), pl(3, e);
        } catch (w) {
          B(e, e.return, w);
        }
        try {
          Fn(5, e, e.return);
        } catch (w) {
          B(e, e.return, w);
        }
      }
      break;
    case 1:
      ze(t, e), De(e), r & 512 && n !== null && Kt(n, n.return);
      break;
    case 5:
      if (ze(t, e), De(e), r & 512 && n !== null && Kt(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          In(l, "");
        } catch (w) {
          B(e, e.return, w);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var u = e.memoizedProps, o = n !== null ? n.memoizedProps : u, i = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          i === "input" && u.type === "radio" && u.name != null && hs(l, u), uu(i, o);
          var f = uu(i, u);
          for (o = 0; o < s.length; o += 2) {
            var m = s[o], h = s[o + 1];
            m === "style" ? As(l, h) : m === "dangerouslySetInnerHTML" ? ys(l, h) : m === "children" ? In(l, h) : Xu(l, m, h, f);
          }
          switch (i) {
            case "input":
              eu(l, u);
              break;
            case "textarea":
              ms(l, u);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!u.multiple;
              var g = u.value;
              g != null ? qt(l, !!u.multiple, g, !1) : p !== !!u.multiple && (u.defaultValue != null ? qt(
                l,
                !!u.multiple,
                u.defaultValue,
                !0
              ) : qt(l, !!u.multiple, u.multiple ? [] : "", !1));
          }
          l[Qn] = u;
        } catch (w) {
          B(e, e.return, w);
        }
      }
      break;
    case 6:
      if (ze(t, e), De(e), r & 4) {
        if (e.stateNode === null) throw Error(y(162));
        l = e.stateNode, u = e.memoizedProps;
        try {
          l.nodeValue = u;
        } catch (w) {
          B(e, e.return, w);
        }
      }
      break;
    case 3:
      if (ze(t, e), De(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Hn(t.containerInfo);
      } catch (w) {
        B(e, e.return, w);
      }
      break;
    case 4:
      ze(t, e), De(e);
      break;
    case 13:
      ze(t, e), De(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (No = Q())), r & 4 && Di(e);
      break;
    case 22:
      if (m = n !== null && n.memoizedState !== null, e.mode & 1 ? (ue = (f = ue) || m, ze(t, e), ue = f) : ze(t, e), De(e), r & 8192) {
        if (f = e.memoizedState !== null, (e.stateNode.isHidden = f) && !m && e.mode & 1) for (C = e, m = e.child; m !== null; ) {
          for (h = C = m; C !== null; ) {
            switch (p = C, g = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Fn(4, p, p.return);
                break;
              case 1:
                Kt(p, p.return);
                var A = p.stateNode;
                if (typeof A.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, A.props = t.memoizedProps, A.state = t.memoizedState, A.componentWillUnmount();
                  } catch (w) {
                    B(r, n, w);
                  }
                }
                break;
              case 5:
                Kt(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  Oi(h);
                  continue;
                }
            }
            g !== null ? (g.return = p, C = g) : Oi(h);
          }
          m = m.sibling;
        }
        e: for (m = null, h = e; ; ) {
          if (h.tag === 5) {
            if (m === null) {
              m = h;
              try {
                l = h.stateNode, f ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (i = h.stateNode, s = h.memoizedProps.style, o = s != null && s.hasOwnProperty("display") ? s.display : null, i.style.display = gs("display", o));
              } catch (w) {
                B(e, e.return, w);
              }
            }
          } else if (h.tag === 6) {
            if (m === null) try {
              h.stateNode.nodeValue = f ? "" : h.memoizedProps;
            } catch (w) {
              B(e, e.return, w);
            }
          } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
            h.child.return = h, h = h.child;
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null; ) {
            if (h.return === null || h.return === e) break e;
            m === h && (m = null), h = h.return;
          }
          m === h && (m = null), h.sibling.return = h.return, h = h.sibling;
        }
      }
      break;
    case 19:
      ze(t, e), De(e), r & 4 && Di(e);
      break;
    case 21:
      break;
    default:
      ze(
        t,
        e
      ), De(e);
  }
}
function De(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ba(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(y(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (In(l, ""), r.flags &= -33);
          var u = Ri(e);
          Du(e, u, l);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo, i = Ri(e);
          Ru(e, i, o);
          break;
        default:
          throw Error(y(161));
      }
    } catch (s) {
      B(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function gd(e, t, n) {
  C = e, Ka(e);
}
function Ka(e, t, n) {
  for (var r = (e.mode & 1) !== 0; C !== null; ) {
    var l = C, u = l.child;
    if (l.tag === 22 && r) {
      var o = l.memoizedState !== null || Ar;
      if (!o) {
        var i = l.alternate, s = i !== null && i.memoizedState !== null || ue;
        i = Ar;
        var f = ue;
        if (Ar = o, (ue = s) && !f) for (C = l; C !== null; ) o = C, s = o.child, o.tag === 22 && o.memoizedState !== null ? Vi(l) : s !== null ? (s.return = o, C = s) : Vi(l);
        for (; u !== null; ) C = u, Ka(u), u = u.sibling;
        C = l, Ar = i, ue = f;
      }
      Ii(e);
    } else l.subtreeFlags & 8772 && u !== null ? (u.return = l, C = u) : Ii(e);
  }
}
function Ii(e) {
  for (; C !== null; ) {
    var t = C;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            ue || pl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !ue) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : Le(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var u = t.updateQueue;
            u !== null && wi(t, u, r);
            break;
          case 3:
            var o = t.updateQueue;
            if (o !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              wi(t, o, n);
            }
            break;
          case 5:
            var i = t.stateNode;
            if (n === null && t.flags & 4) {
              n = i;
              var s = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s.autoFocus && n.focus();
                  break;
                case "img":
                  s.src && (n.src = s.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var f = t.alternate;
              if (f !== null) {
                var m = f.memoizedState;
                if (m !== null) {
                  var h = m.dehydrated;
                  h !== null && Hn(h);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(y(163));
        }
        ue || t.flags & 512 && Mu(t);
      } catch (p) {
        B(t, t.return, p);
      }
    }
    if (t === e) {
      C = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, C = n;
      break;
    }
    C = t.return;
  }
}
function Oi(e) {
  for (; C !== null; ) {
    var t = C;
    if (t === e) {
      C = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, C = n;
      break;
    }
    C = t.return;
  }
}
function Vi(e) {
  for (; C !== null; ) {
    var t = C;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            pl(4, t);
          } catch (s) {
            B(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              B(t, l, s);
            }
          }
          var u = t.return;
          try {
            Mu(t);
          } catch (s) {
            B(t, u, s);
          }
          break;
        case 5:
          var o = t.return;
          try {
            Mu(t);
          } catch (s) {
            B(t, o, s);
          }
      }
    } catch (s) {
      B(t, t.return, s);
    }
    if (t === e) {
      C = null;
      break;
    }
    var i = t.sibling;
    if (i !== null) {
      i.return = t.return, C = i;
      break;
    }
    C = t.return;
  }
}
var Ad = Math.ceil, $r = Je.ReactCurrentDispatcher, Eo = Je.ReactCurrentOwner, xe = Je.ReactCurrentBatchConfig, M = 0, $ = null, K = null, te = 0, ve = 0, Yt = yt(0), q = 0, _n = null, jt = 0, hl = 0, xo = 0, Mn = null, fe = null, No = 0, sn = 1 / 0, We = null, el = !1, Iu = null, ft = null, wr = !1, ut = null, tl = 0, Rn = 0, Ou = null, jr = -1, Fr = 0;
function se() {
  return M & 6 ? Q() : jr !== -1 ? jr : jr = Q();
}
function dt(e) {
  return e.mode & 1 ? M & 2 && te !== 0 ? te & -te : nd.transition !== null ? (Fr === 0 && (Fr = js()), Fr) : (e = R, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Vs(e.type)), e) : 1;
}
function Me(e, t, n, r) {
  if (50 < Rn) throw Rn = 0, Ou = null, Error(y(185));
  $n(e, n, r), (!(M & 2) || e !== $) && (e === $ && (!(M & 2) && (hl |= n), q === 4 && rt(e, te)), me(e, r), n === 1 && M === 0 && !(t.mode & 1) && (sn = Q() + 500, cl && gt()));
}
function me(e, t) {
  var n = e.callbackNode;
  tf(e, t);
  var r = Vr(e, e === $ ? te : 0);
  if (r === 0) n !== null && Ko(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Ko(n), t === 1) e.tag === 0 ? td(Ui.bind(null, e)) : ra(Ui.bind(null, e)), _f(function() {
      !(M & 6) && gt();
    }), n = null;
    else {
      switch (Fs(r)) {
        case 1:
          n = _u;
          break;
        case 4:
          n = Ls;
          break;
        case 16:
          n = Or;
          break;
        case 536870912:
          n = Ps;
          break;
        default:
          n = Or;
      }
      n = tc(n, Ya.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Ya(e, t) {
  if (jr = -1, Fr = 0, M & 6) throw Error(y(327));
  var n = e.callbackNode;
  if (en() && e.callbackNode !== n) return null;
  var r = Vr(e, e === $ ? te : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = nl(e, r);
  else {
    t = r;
    var l = M;
    M |= 2;
    var u = Ja();
    ($ !== e || te !== t) && (We = null, sn = Q() + 500, Nt(e, t));
    do
      try {
        Sd();
        break;
      } catch (i) {
        qa(e, i);
      }
    while (!0);
    co(), $r.current = u, M = l, K !== null ? t = 0 : ($ = null, te = 0, t = q);
  }
  if (t !== 0) {
    if (t === 2 && (l = cu(e), l !== 0 && (r = l, t = Vu(e, l))), t === 1) throw n = _n, Nt(e, 0), rt(e, r), me(e, Q()), n;
    if (t === 6) rt(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !wd(l) && (t = nl(e, r), t === 2 && (u = cu(e), u !== 0 && (r = u, t = Vu(e, u))), t === 1)) throw n = _n, Nt(e, 0), rt(e, r), me(e, Q()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(y(345));
        case 2:
          St(e, fe, We);
          break;
        case 3:
          if (rt(e, r), (r & 130023424) === r && (t = No + 500 - Q(), 10 < t)) {
            if (Vr(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              se(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = gu(St.bind(null, e, fe, We), t);
            break;
          }
          St(e, fe, We);
          break;
        case 4:
          if (rt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var o = 31 - Fe(r);
            u = 1 << o, o = t[o], o > l && (l = o), r &= ~u;
          }
          if (r = l, r = Q() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ad(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = gu(St.bind(null, e, fe, We), r);
            break;
          }
          St(e, fe, We);
          break;
        case 5:
          St(e, fe, We);
          break;
        default:
          throw Error(y(329));
      }
    }
  }
  return me(e, Q()), e.callbackNode === n ? Ya.bind(null, e) : null;
}
function Vu(e, t) {
  var n = Mn;
  return e.current.memoizedState.isDehydrated && (Nt(e, t).flags |= 256), e = nl(e, t), e !== 2 && (t = fe, fe = n, t !== null && Uu(t)), e;
}
function Uu(e) {
  fe === null ? fe = e : fe.push.apply(fe, e);
}
function wd(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], u = l.getSnapshot;
        l = l.value;
        try {
          if (!Re(u(), l)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function rt(e, t) {
  for (t &= ~xo, t &= ~hl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Fe(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Ui(e) {
  if (M & 6) throw Error(y(327));
  en();
  var t = Vr(e, 0);
  if (!(t & 1)) return me(e, Q()), null;
  var n = nl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = cu(e);
    r !== 0 && (t = r, n = Vu(e, r));
  }
  if (n === 1) throw n = _n, Nt(e, 0), rt(e, t), me(e, Q()), n;
  if (n === 6) throw Error(y(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, St(e, fe, We), me(e, Q()), null;
}
function To(e, t) {
  var n = M;
  M |= 1;
  try {
    return e(t);
  } finally {
    M = n, M === 0 && (sn = Q() + 500, cl && gt());
  }
}
function Ft(e) {
  ut !== null && ut.tag === 0 && !(M & 6) && en();
  var t = M;
  M |= 1;
  var n = xe.transition, r = R;
  try {
    if (xe.transition = null, R = 1, e) return e();
  } finally {
    R = r, xe.transition = n, M = t, !(M & 6) && gt();
  }
}
function zo() {
  ve = Yt.current, O(Yt);
}
function Nt(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Jf(n)), K !== null) for (n = K.return; n !== null; ) {
    var r = n;
    switch (io(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Zr();
        break;
      case 3:
        un(), O(pe), O(oe), yo();
        break;
      case 5:
        vo(r);
        break;
      case 4:
        un();
        break;
      case 13:
        O(H);
        break;
      case 19:
        O(H);
        break;
      case 10:
        fo(r.type._context);
        break;
      case 22:
      case 23:
        zo();
    }
    n = n.return;
  }
  if ($ = e, K = e = pt(e.current, null), te = ve = t, q = 0, _n = null, xo = hl = jt = 0, fe = Mn = null, Et !== null) {
    for (t = 0; t < Et.length; t++) if (n = Et[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, u = n.pending;
      if (u !== null) {
        var o = u.next;
        u.next = l, r.next = o;
      }
      n.pending = r;
    }
    Et = null;
  }
  return e;
}
function qa(e, t) {
  do {
    var n = K;
    try {
      if (co(), zr.current = br, _r) {
        for (var r = W.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        _r = !1;
      }
      if (Pt = 0, b = Y = W = null, jn = !1, Yn = 0, Eo.current = null, n === null || n.return === null) {
        q = 1, _n = t, K = null;
        break;
      }
      e: {
        var u = e, o = n.return, i = n, s = t;
        if (t = te, i.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var f = s, m = i, h = m.tag;
          if (!(m.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var p = m.alternate;
            p ? (m.updateQueue = p.updateQueue, m.memoizedState = p.memoizedState, m.lanes = p.lanes) : (m.updateQueue = null, m.memoizedState = null);
          }
          var g = Ni(o);
          if (g !== null) {
            g.flags &= -257, Ti(g, o, i, u, t), g.mode & 1 && xi(u, f, t), t = g, s = f;
            var A = t.updateQueue;
            if (A === null) {
              var w = /* @__PURE__ */ new Set();
              w.add(s), t.updateQueue = w;
            } else A.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              xi(u, f, t), Lo();
              break e;
            }
            s = Error(y(426));
          }
        } else if (U && i.mode & 1) {
          var F = Ni(o);
          if (F !== null) {
            !(F.flags & 65536) && (F.flags |= 256), Ti(F, o, i, u, t), so(on(s, i));
            break e;
          }
        }
        u = s = on(s, i), q !== 4 && (q = 2), Mn === null ? Mn = [u] : Mn.push(u), u = o;
        do {
          switch (u.tag) {
            case 3:
              u.flags |= 65536, t &= -t, u.lanes |= t;
              var d = Fa(u, s, t);
              Ai(u, d);
              break e;
            case 1:
              i = s;
              var a = u.type, c = u.stateNode;
              if (!(u.flags & 128) && (typeof a.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (ft === null || !ft.has(c)))) {
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var v = Ma(u, i, t);
                Ai(u, v);
                break e;
              }
          }
          u = u.return;
        } while (u !== null);
      }
      ba(n);
    } catch (k) {
      t = k, K === n && n !== null && (K = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Ja() {
  var e = $r.current;
  return $r.current = br, e === null ? br : e;
}
function Lo() {
  (q === 0 || q === 3 || q === 2) && (q = 4), $ === null || !(jt & 268435455) && !(hl & 268435455) || rt($, te);
}
function nl(e, t) {
  var n = M;
  M |= 2;
  var r = Ja();
  ($ !== e || te !== t) && (We = null, Nt(e, t));
  do
    try {
      kd();
      break;
    } catch (l) {
      qa(e, l);
    }
  while (!0);
  if (co(), M = n, $r.current = r, K !== null) throw Error(y(261));
  return $ = null, te = 0, q;
}
function kd() {
  for (; K !== null; ) _a(K);
}
function Sd() {
  for (; K !== null && !Xc(); ) _a(K);
}
function _a(e) {
  var t = ec(e.alternate, e, ve);
  e.memoizedProps = e.pendingProps, t === null ? ba(e) : K = t, Eo.current = null;
}
function ba(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = md(n, t), n !== null) {
        n.flags &= 32767, K = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        q = 6, K = null;
        return;
      }
    } else if (n = hd(n, t, ve), n !== null) {
      K = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      K = t;
      return;
    }
    K = t = e;
  } while (t !== null);
  q === 0 && (q = 5);
}
function St(e, t, n) {
  var r = R, l = xe.transition;
  try {
    xe.transition = null, R = 1, Cd(e, t, n, r);
  } finally {
    xe.transition = l, R = r;
  }
  return null;
}
function Cd(e, t, n, r) {
  do
    en();
  while (ut !== null);
  if (M & 6) throw Error(y(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(y(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var u = n.lanes | n.childLanes;
  if (nf(e, u), e === $ && (K = $ = null, te = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || wr || (wr = !0, tc(Or, function() {
    return en(), null;
  })), u = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || u) {
    u = xe.transition, xe.transition = null;
    var o = R;
    R = 1;
    var i = M;
    M |= 4, Eo.current = null, yd(e, n), Xa(n, e), Zf(vu), Ur = !!mu, vu = mu = null, e.current = n, gd(n), Kc(), M = i, R = o, xe.transition = u;
  } else e.current = n;
  if (wr && (wr = !1, ut = e, tl = l), u = e.pendingLanes, u === 0 && (ft = null), Jc(n.stateNode), me(e, Q()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (el) throw el = !1, e = Iu, Iu = null, e;
  return tl & 1 && e.tag !== 0 && en(), u = e.pendingLanes, u & 1 ? e === Ou ? Rn++ : (Rn = 0, Ou = e) : Rn = 0, gt(), null;
}
function en() {
  if (ut !== null) {
    var e = Fs(tl), t = xe.transition, n = R;
    try {
      if (xe.transition = null, R = 16 > e ? 16 : e, ut === null) var r = !1;
      else {
        if (e = ut, ut = null, tl = 0, M & 6) throw Error(y(331));
        var l = M;
        for (M |= 4, C = e.current; C !== null; ) {
          var u = C, o = u.child;
          if (C.flags & 16) {
            var i = u.deletions;
            if (i !== null) {
              for (var s = 0; s < i.length; s++) {
                var f = i[s];
                for (C = f; C !== null; ) {
                  var m = C;
                  switch (m.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Fn(8, m, u);
                  }
                  var h = m.child;
                  if (h !== null) h.return = m, C = h;
                  else for (; C !== null; ) {
                    m = C;
                    var p = m.sibling, g = m.return;
                    if (Za(m), m === f) {
                      C = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = g, C = p;
                      break;
                    }
                    C = g;
                  }
                }
              }
              var A = u.alternate;
              if (A !== null) {
                var w = A.child;
                if (w !== null) {
                  A.child = null;
                  do {
                    var F = w.sibling;
                    w.sibling = null, w = F;
                  } while (w !== null);
                }
              }
              C = u;
            }
          }
          if (u.subtreeFlags & 2064 && o !== null) o.return = u, C = o;
          else e: for (; C !== null; ) {
            if (u = C, u.flags & 2048) switch (u.tag) {
              case 0:
              case 11:
              case 15:
                Fn(9, u, u.return);
            }
            var d = u.sibling;
            if (d !== null) {
              d.return = u.return, C = d;
              break e;
            }
            C = u.return;
          }
        }
        var a = e.current;
        for (C = a; C !== null; ) {
          o = C;
          var c = o.child;
          if (o.subtreeFlags & 2064 && c !== null) c.return = o, C = c;
          else e: for (o = a; C !== null; ) {
            if (i = C, i.flags & 2048) try {
              switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  pl(9, i);
              }
            } catch (k) {
              B(i, i.return, k);
            }
            if (i === o) {
              C = null;
              break e;
            }
            var v = i.sibling;
            if (v !== null) {
              v.return = i.return, C = v;
              break e;
            }
            C = i.return;
          }
        }
        if (M = l, gt(), Ve && typeof Ve.onPostCommitFiberRoot == "function") try {
          Ve.onPostCommitFiberRoot(ul, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      R = n, xe.transition = t;
    }
  }
  return !1;
}
function Hi(e, t, n) {
  t = on(n, t), t = Fa(e, t, 1), e = ct(e, t, 1), t = se(), e !== null && ($n(e, 1, t), me(e, t));
}
function B(e, t, n) {
  if (e.tag === 3) Hi(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Hi(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ft === null || !ft.has(r))) {
        e = on(n, e), e = Ma(t, e, 1), t = ct(t, e, 1), e = se(), t !== null && ($n(t, 1, e), me(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Ed(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = se(), e.pingedLanes |= e.suspendedLanes & n, $ === e && (te & n) === n && (q === 4 || q === 3 && (te & 130023424) === te && 500 > Q() - No ? Nt(e, 0) : xo |= n), me(e, t);
}
function $a(e, t) {
  t === 0 && (e.mode & 1 ? (t = cr, cr <<= 1, !(cr & 130023424) && (cr = 4194304)) : t = 1);
  var n = se();
  e = Ye(e, t), e !== null && ($n(e, t, n), me(e, n));
}
function xd(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), $a(e, n);
}
function Nd(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(y(314));
  }
  r !== null && r.delete(t), $a(e, n);
}
var ec;
ec = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || pe.current) de = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return de = !1, pd(e, t, n);
    de = !!(e.flags & 131072);
  }
  else de = !1, U && t.flags & 1048576 && la(t, Xr, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Pr(e, t), e = t.pendingProps;
      var l = nn(t, oe.current);
      $t(t, n), l = Ao(null, t, r, e, l, n);
      var u = wo();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, he(r) ? (u = !0, Br(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ho(t), l.updater = dl, t.stateNode = l, l._reactInternals = t, xu(t, r, e, n), t = zu(null, t, r, !0, u, n)) : (t.tag = 0, U && u && oo(t), ie(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Pr(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = zd(r), e = Le(r, e), l) {
          case 0:
            t = Tu(null, t, r, e, n);
            break e;
          case 1:
            t = Pi(null, t, r, e, n);
            break e;
          case 11:
            t = zi(null, t, r, e, n);
            break e;
          case 14:
            t = Li(null, t, r, Le(r.type, e), n);
            break e;
        }
        throw Error(y(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), Tu(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), Pi(e, t, r, l, n);
    case 3:
      e: {
        if (Oa(t), e === null) throw Error(y(387));
        r = t.pendingProps, u = t.memoizedState, l = u.element, ca(e, t), qr(t, r, null, n);
        var o = t.memoizedState;
        if (r = o.element, u.isDehydrated) if (u = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
          l = on(Error(y(423)), t), t = ji(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = on(Error(y(424)), t), t = ji(e, t, r, n, l);
          break e;
        } else for (ye = at(t.stateNode.containerInfo.firstChild), ge = t, U = !0, je = null, n = sa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (rn(), r === l) {
            t = qe(e, t, n);
            break e;
          }
          ie(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return fa(t), e === null && Su(t), r = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, o = l.children, yu(r, l) ? o = null : u !== null && yu(r, u) && (t.flags |= 32), Ia(e, t), ie(e, t, o, n), t.child;
    case 6:
      return e === null && Su(t), null;
    case 13:
      return Va(e, t, n);
    case 4:
      return mo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ln(t, null, r, n) : ie(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), zi(e, t, r, l, n);
    case 7:
      return ie(e, t, t.pendingProps, n), t.child;
    case 8:
      return ie(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return ie(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, u = t.memoizedProps, o = l.value, D(Kr, r._currentValue), r._currentValue = o, u !== null) if (Re(u.value, o)) {
          if (u.children === l.children && !pe.current) {
            t = qe(e, t, n);
            break e;
          }
        } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
          var i = u.dependencies;
          if (i !== null) {
            o = u.child;
            for (var s = i.firstContext; s !== null; ) {
              if (s.context === r) {
                if (u.tag === 1) {
                  s = Qe(-1, n & -n), s.tag = 2;
                  var f = u.updateQueue;
                  if (f !== null) {
                    f = f.shared;
                    var m = f.pending;
                    m === null ? s.next = s : (s.next = m.next, m.next = s), f.pending = s;
                  }
                }
                u.lanes |= n, s = u.alternate, s !== null && (s.lanes |= n), Cu(
                  u.return,
                  n,
                  t
                ), i.lanes |= n;
                break;
              }
              s = s.next;
            }
          } else if (u.tag === 10) o = u.type === t.type ? null : u.child;
          else if (u.tag === 18) {
            if (o = u.return, o === null) throw Error(y(341));
            o.lanes |= n, i = o.alternate, i !== null && (i.lanes |= n), Cu(o, n, t), o = u.sibling;
          } else o = u.child;
          if (o !== null) o.return = u;
          else for (o = u; o !== null; ) {
            if (o === t) {
              o = null;
              break;
            }
            if (u = o.sibling, u !== null) {
              u.return = o.return, o = u;
              break;
            }
            o = o.return;
          }
          u = o;
        }
        ie(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, $t(t, n), l = Ne(l), r = r(l), t.flags |= 1, ie(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Le(r, t.pendingProps), l = Le(r.type, l), Li(e, t, r, l, n);
    case 15:
      return Ra(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), Pr(e, t), t.tag = 1, he(r) ? (e = !0, Br(t)) : e = !1, $t(t, n), ja(t, r, l), xu(t, r, l, n), zu(null, t, r, !0, e, n);
    case 19:
      return Ua(e, t, n);
    case 22:
      return Da(e, t, n);
  }
  throw Error(y(156, t.tag));
};
function tc(e, t) {
  return zs(e, t);
}
function Td(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ee(e, t, n, r) {
  return new Td(e, t, n, r);
}
function Po(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function zd(e) {
  if (typeof e == "function") return Po(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Yu) return 11;
    if (e === qu) return 14;
  }
  return 2;
}
function pt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ee(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Mr(e, t, n, r, l, u) {
  var o = 2;
  if (r = e, typeof e == "function") Po(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else e: switch (e) {
    case Vt:
      return Tt(n.children, l, u, t);
    case Ku:
      o = 8, l |= 8;
      break;
    case ql:
      return e = Ee(12, n, t, l | 2), e.elementType = ql, e.lanes = u, e;
    case Jl:
      return e = Ee(13, n, t, l), e.elementType = Jl, e.lanes = u, e;
    case _l:
      return e = Ee(19, n, t, l), e.elementType = _l, e.lanes = u, e;
    case fs:
      return ml(n, l, u, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case as:
          o = 10;
          break e;
        case cs:
          o = 9;
          break e;
        case Yu:
          o = 11;
          break e;
        case qu:
          o = 14;
          break e;
        case et:
          o = 16, r = null;
          break e;
      }
      throw Error(y(130, e == null ? e : typeof e, ""));
  }
  return t = Ee(o, n, t, l), t.elementType = e, t.type = r, t.lanes = u, t;
}
function Tt(e, t, n, r) {
  return e = Ee(7, e, r, t), e.lanes = n, e;
}
function ml(e, t, n, r) {
  return e = Ee(22, e, r, t), e.elementType = fs, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Xl(e, t, n) {
  return e = Ee(6, e, null, t), e.lanes = n, e;
}
function Kl(e, t, n) {
  return t = Ee(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Ld(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Tl(0), this.expirationTimes = Tl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Tl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function jo(e, t, n, r, l, u, o, i, s) {
  return e = new Ld(e, t, n, i, s), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = Ee(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ho(u), e;
}
function Pd(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Ot, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function nc(e) {
  if (!e) return mt;
  e = e._reactInternals;
  e: {
    if (Rt(e) !== e || e.tag !== 1) throw Error(y(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (he(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(y(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (he(n)) return na(e, n, t);
  }
  return t;
}
function rc(e, t, n, r, l, u, o, i, s) {
  return e = jo(n, r, !0, e, l, u, o, i, s), e.context = nc(null), n = e.current, r = se(), l = dt(n), u = Qe(r, l), u.callback = t ?? null, ct(n, u, l), e.current.lanes = l, $n(e, l, r), me(e, r), e;
}
function vl(e, t, n, r) {
  var l = t.current, u = se(), o = dt(l);
  return n = nc(n), t.context === null ? t.context = n : t.pendingContext = n, t = Qe(u, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ct(l, t, o), e !== null && (Me(e, l, o, u), Tr(e, l, o)), o;
}
function rl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Wi(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Fo(e, t) {
  Wi(e, t), (e = e.alternate) && Wi(e, t);
}
function jd() {
  return null;
}
var lc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Mo(e) {
  this._internalRoot = e;
}
yl.prototype.render = Mo.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(y(409));
  vl(e, t, null, null);
};
yl.prototype.unmount = Mo.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Ft(function() {
      vl(null, e, null, null);
    }), t[Ke] = null;
  }
};
function yl(e) {
  this._internalRoot = e;
}
yl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Ds();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < nt.length && t !== 0 && t < nt[n].priority; n++) ;
    nt.splice(n, 0, e), n === 0 && Os(e);
  }
};
function Ro(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function gl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Gi() {
}
function Fd(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var f = rl(o);
        u.call(f);
      };
    }
    var o = rc(t, r, e, 0, null, !1, !1, "", Gi);
    return e._reactRootContainer = o, e[Ke] = o.current, Zn(e.nodeType === 8 ? e.parentNode : e), Ft(), o;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var i = r;
    r = function() {
      var f = rl(s);
      i.call(f);
    };
  }
  var s = jo(e, 0, !1, null, null, !1, !1, "", Gi);
  return e._reactRootContainer = s, e[Ke] = s.current, Zn(e.nodeType === 8 ? e.parentNode : e), Ft(function() {
    vl(t, s, n, r);
  }), s;
}
function Al(e, t, n, r, l) {
  var u = n._reactRootContainer;
  if (u) {
    var o = u;
    if (typeof l == "function") {
      var i = l;
      l = function() {
        var s = rl(o);
        i.call(s);
      };
    }
    vl(t, o, e, l);
  } else o = Fd(n, t, e, l, r);
  return rl(o);
}
Ms = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = En(t.pendingLanes);
        n !== 0 && (bu(t, n | 1), me(t, Q()), !(M & 6) && (sn = Q() + 500, gt()));
      }
      break;
    case 13:
      Ft(function() {
        var r = Ye(e, 1);
        if (r !== null) {
          var l = se();
          Me(r, e, 1, l);
        }
      }), Fo(e, 1);
  }
};
$u = function(e) {
  if (e.tag === 13) {
    var t = Ye(e, 134217728);
    if (t !== null) {
      var n = se();
      Me(t, e, 134217728, n);
    }
    Fo(e, 134217728);
  }
};
Rs = function(e) {
  if (e.tag === 13) {
    var t = dt(e), n = Ye(e, t);
    if (n !== null) {
      var r = se();
      Me(n, e, t, r);
    }
    Fo(e, t);
  }
};
Ds = function() {
  return R;
};
Is = function(e, t) {
  var n = R;
  try {
    return R = e, t();
  } finally {
    R = n;
  }
};
iu = function(e, t, n) {
  switch (t) {
    case "input":
      if (eu(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = al(r);
            if (!l) throw Error(y(90));
            ps(r), eu(r, l);
          }
        }
      }
      break;
    case "textarea":
      ms(e, n);
      break;
    case "select":
      t = n.value, t != null && qt(e, !!n.multiple, t, !1);
  }
};
Ss = To;
Cs = Ft;
var Md = { usingClientEntryPoint: !1, Events: [tr, Gt, al, ws, ks, To] }, kn = { findFiberByHostInstance: Ct, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Rd = { bundleType: kn.bundleType, version: kn.version, rendererPackageName: kn.rendererPackageName, rendererConfig: kn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Je.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Ns(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: kn.findFiberByHostInstance || jd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var kr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!kr.isDisabled && kr.supportsFiber) try {
    ul = kr.inject(Rd), Ve = kr;
  } catch {
  }
}
we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Md;
we.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ro(t)) throw Error(y(200));
  return Pd(e, t, null, n);
};
we.createRoot = function(e, t) {
  if (!Ro(e)) throw Error(y(299));
  var n = !1, r = "", l = lc;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = jo(e, 1, !1, null, null, n, !1, r, l), e[Ke] = t.current, Zn(e.nodeType === 8 ? e.parentNode : e), new Mo(t);
};
we.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(y(188)) : (e = Object.keys(e).join(","), Error(y(268, e)));
  return e = Ns(t), e = e === null ? null : e.stateNode, e;
};
we.flushSync = function(e) {
  return Ft(e);
};
we.hydrate = function(e, t, n) {
  if (!gl(t)) throw Error(y(200));
  return Al(null, e, t, !0, n);
};
we.hydrateRoot = function(e, t, n) {
  if (!Ro(e)) throw Error(y(405));
  var r = n != null && n.hydratedSources || null, l = !1, u = "", o = lc;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = rc(t, null, e, 1, n ?? null, l, !1, u, o), e[Ke] = t.current, Zn(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new yl(t);
};
we.render = function(e, t, n) {
  if (!gl(t)) throw Error(y(200));
  return Al(null, e, t, !1, n);
};
we.unmountComponentAtNode = function(e) {
  if (!gl(e)) throw Error(y(40));
  return e._reactRootContainer ? (Ft(function() {
    Al(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ke] = null;
    });
  }), !0) : !1;
};
we.unstable_batchedUpdates = To;
we.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!gl(n)) throw Error(y(200));
  if (e == null || e._reactInternals === void 0) throw Error(y(38));
  return Al(e, t, n, !1, r);
};
we.version = "18.3.1-next-f1338f8080-20240426";
function uc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uc);
    } catch (e) {
      console.error(e);
    }
}
uc(), us.exports = we;
var oc = us.exports, ic, Zi = oc;
ic = Zi.createRoot, Zi.hydrateRoot;
const Dd = "th";
function Id(e, t) {
  return e ? typeof e == "string" ? e : e[t] || e.th || e.en || "" : "";
}
const Od = _.createContext({ lang: Dd, setLang: () => {
} });
function Vd() {
  return _.useContext(Od);
}
function Ud(e) {
  const { lang: t } = Vd();
  return _.useCallback((n) => Id(e[n], t), [e, t]);
}
const Bi = "__se_safe_storage_probe__", Hd = "[safeStorage] Browser storage is unavailable or blocked; using per-tab in-memory storage (persisted sessions and preferences become session-only).";
function Wd(e, t = (n) => console.warn(n)) {
  const n = /* @__PURE__ */ new Map();
  let r, l = !1;
  const u = () => {
    if (r !== void 0) return r;
    try {
      r = e() ?? null, r && (r.setItem(Bi, "1"), r.removeItem(Bi));
    } catch {
      r = null;
    }
    return r === null && !l && (l = !0, t(Hd)), r;
  };
  return {
    get length() {
      const o = u();
      return o ? o.length : n.size;
    },
    clear() {
      const o = u();
      o ? o.clear() : n.clear();
    },
    getItem(o) {
      const i = u();
      return i ? i.getItem(o) : n.get(o) ?? null;
    },
    key(o) {
      const i = u();
      return i ? i.key(o) : Array.from(n.keys())[o] ?? null;
    },
    removeItem(o) {
      const i = u();
      i ? i.removeItem(o) : n.delete(o);
    },
    setItem(o, i) {
      const s = u();
      s ? s.setItem(o, i) : n.set(o, String(i));
    }
  };
}
const Qi = Wd(() => window.localStorage);
function Gd(e, t, n, r = !1) {
  const l = matchMedia("(prefers-reduced-motion: reduce)"), u = new AbortController(), { signal: o } = u;
  let i, s = 0, f = 0, m = 0, h = 0, p = 0, g = !1, A = !1, w = 0;
  const F = () => Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
  let d = F();
  function a(T) {
    if (s = 0, o.aborted || !i || A || document.hidden || !e.offsetWidth) return;
    const z = T > w;
    if (T - f >= 50 || z || l.matches) {
      const X = r && !l.matches && e.hasAttribute("data-speaking");
      i.draw(T, {
        calm: l.matches,
        wave: h,
        sleep: (z || T < p) && !l.matches,
        floating: !0,
        x: 0,
        y: X ? 0.045 * Math.sin(T / 115) : 0,
        angle: X ? 10 + 6 * Math.sin(T / 300) : 0,
        scale: 114,
        puzzled: !1,
        smile: X && Math.sin(T / 75) > -0.2,
        blink: 0
      }), f = T, e.dataset.render = "3d";
    }
    !l.matches && !z && (s = requestAnimationFrame(a));
  }
  function c() {
    w = performance.now() + 45e3, !o.aborted && !s && i && !A && (s = requestAnimationFrame(a));
  }
  function v() {
    e.offsetWidth && (i == null || i.resize(Math.min(devicePixelRatio, 2)), c());
  }
  function k() {
    const T = F();
    T > 1 && Math.abs(T - d) < 3 || (A = T > 1 && T > d, d = T, e.toggleAttribute("data-faded", A), A || c());
  }
  function E() {
    cancelAnimationFrame(s), s = 0, i == null || i.dispose(), i = void 0, delete e.dataset.render;
  }
  async function x() {
    if (!n) return;
    const T = navigator.connection;
    if (!(o.aborted || document.hidden || i || g || T != null && T.saveData)) {
      g = !0;
      try {
        const z = t.getContext("webgl2", { alpha: !0, antialias: !0 });
        if (!z) return;
        const X = await import("./dawn-engine.js");
        if (o.aborted || z.isContextLost()) return;
        i = X.createRenderer(
          t,
          c,
          z,
          "./assets/brand/sunday-logo-mark.png"
        ), i.select(2), v();
      } catch {
        E();
      } finally {
        g = !1;
      }
    }
  }
  const N = new ResizeObserver(v);
  return N.observe(e), r || window.addEventListener("scroll", k, { passive: !0, signal: o }), window.addEventListener("resize", v, { signal: o }), document.addEventListener(
    "visibilitychange",
    () => {
      document.hidden ? (cancelAnimationFrame(s), s = 0) : (x(), v());
    },
    { signal: o }
  ), e.addEventListener(
    "sundi-wave",
    (T) => {
      l.matches || (p = performance.now() + (T.detail === "wake" ? 420 : 0), h = p + 1550, c());
    },
    { signal: o }
  ), e.addEventListener(
    "sundi-stop",
    () => {
      h = 0, p = 0;
    },
    { signal: o }
  ), l.addEventListener("change", c, { signal: o }), e.addEventListener("pointerenter", c, { signal: o }), e.addEventListener("focus", c, { signal: o }), t.addEventListener(
    "webglcontextlost",
    (T) => {
      T.preventDefault(), E();
    },
    { signal: o }
  ), t.addEventListener("webglcontextrestored", x, { signal: o }), m = window.setTimeout(x, r ? 0 : 500), () => {
    u.abort(), clearTimeout(m), N.disconnect(), E();
  };
}
const Zd = "data:image/webp;base64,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";
function Bd({ message: e, animated: t }) {
  const n = _.useRef(null), r = _.useRef(null);
  return _.useLayoutEffect(() => {
    const l = n.current;
    return Gd(l, l.querySelector("canvas"), t, !0);
  }, [t]), _.useLayoutEffect(() => {
    const l = n.current, u = r.current, o = matchMedia("(prefers-reduced-motion: reduce)");
    let i = 0;
    function s() {
      clearTimeout(i), u.textContent = e, l.removeAttribute("data-speaking"), l.dispatchEvent(new Event("sundi-stop"));
    }
    if (!t || o.matches || !Intl.Segmenter) {
      s();
      return;
    }
    const f = Array.from(
      new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(e),
      (p) => p.segment
    );
    let m = 0;
    function h() {
      if (m >= f.length) {
        s();
        return;
      }
      const p = f[m++];
      u.append(p), i = window.setTimeout(h, /[,.!?。！？]/.test(p) ? 145 : p === " " ? 78 : 36);
    }
    return u.textContent = "", l.setAttribute("data-speaking", ""), l.dispatchEvent(new Event("sundi-wave")), h(), o.addEventListener("change", s), u.parentElement.addEventListener("click", s), () => {
      var p;
      clearTimeout(i), o.removeEventListener("change", s), (p = u.parentElement) == null || p.removeEventListener("click", s);
    };
  }, [e, t]), /* @__PURE__ */ Z.jsxs("div", { className: "se-speech", children: [
    /* @__PURE__ */ Z.jsxs("span", { ref: n, "aria-hidden": "true", children: [
      /* @__PURE__ */ Z.jsx("img", { src: Zd, alt: "" }),
      /* @__PURE__ */ Z.jsx("canvas", {})
    ] }),
    /* @__PURE__ */ Z.jsxs("p", { children: [
      /* @__PURE__ */ Z.jsx("span", { children: e }),
      /* @__PURE__ */ Z.jsx("span", { ref: r, "aria-hidden": "true" })
    ] })
  ] });
}
const Qd = {
  loansStart: { th: "พาชมทะเบียนสัญญา", en: "Tour contracts", zh: "合同导览" },
  loansResume: { th: "ชมทะเบียนสัญญาต่อ", en: "Resume contract tour", zh: "继续合同导览" },
  loansReplay: { th: "ชมทะเบียนสัญญาอีกครั้ง", en: "Replay contract tour", zh: "重看合同导览" },
  types: {
    th: "เริ่มจากดูประเภทสัญญาที่เลือกอยู่ เงินกู้และขายฝากแยกดูได้ที่นี่",
    en: "Check the selected contract type. Switch between loans and sales with redemption here.",
    zh: "先确认合同类型。可在这里切换借款与附回购权的买卖。"
  },
  figures: {
    th: "อ่านชื่อและหน่วยบนการ์ดก่อนเทียบจำนวนสัญญากับยอดเงิน",
    en: "Check labels and units to distinguish contract counts from amounts.",
    zh: "先看卡片名称与单位，区分合同数量和金额。"
  },
  lookup: {
    th: "ค้นหาด้วยเลขสัญญา แล้วตรวจตัวกรองสถานะหากไม่พบรายการ",
    en: "Search by contract number. Check status filters if no results appear.",
    zh: "按合同编号搜索。如果没有结果，请检查状态筛选。"
  },
  start: { th: "พาชมภาพรวม", en: "Tour the dashboard", zh: "导览概览页" },
  resume: { th: "ชมภาพรวมต่อ", en: "Resume dashboard tour", zh: "继续导览" },
  replay: { th: "ชมภาพรวมอีกครั้ง", en: "Replay dashboard tour", zh: "重新导览" },
  overview: {
    th: "เช็กวันที่สรุปข้อมูลก่อนอ่านตัวเลขของพอร์ต",
    en: "Check the reporting date before reading portfolio figures.",
    zh: "先查看数据截至日期，再阅读数字。"
  },
  due: {
    th: "ดูงวดค้างและงวดใกล้ถึงกำหนด ตรวจยอดรับจริงก่อนบันทึก",
    en: "Review overdue and upcoming installments. Verify receipts before recording.",
    zh: "查看逾期和即将到期的款项。记录前核实收款。"
  },
  totals: {
    th: "แยกเงินต้นคงค้างออกจากเงินที่รับเข้าแล้ว",
    en: "Distinguish outstanding principal from amounts already collected.",
    zh: "区分未偿本金和已收款项。"
  },
  chart: {
    th: "ดูช่วงเวลาของกราฟก่อนเปรียบเทียบเงินเข้า เงินออก และยอดสุทธิ",
    en: "Check the chart period before comparing inflow, outflow and net.",
    zh: "比较流入、流出与净额之前，先确认图表的时间范围。"
  },
  back: { th: "ย้อนกลับ", en: "Back", zh: "上一步" },
  next: { th: "ถัดไป", en: "Next", zh: "下一步" },
  finish: { th: "เสร็จสิ้น", en: "Finish", zh: "完成" },
  skip: { th: "พักไว้ก่อน", en: "Pause", zh: "暂停" },
  unavailable: {
    th: "ส่วนนี้ยังไม่แสดงบนหน้าจอ",
    en: "This section is not visible.",
    zh: "此部分暂不可见。"
  }
}, Xd = [
  ["overview", '.d3-hero, .module-intro[data-module="overview"]'],
  ["due", ".installment-queue, .daily > article:first-child"],
  ["totals", ".d3 .kpi-strip, .kpis"],
  ["chart", ".d3-chart, .cash[data-range-card]"]
], Kd = [
  ["types", ".loan-type-switch, .contract-tabs"],
  ["figures", ".loans-kpis, .lending-kpis"],
  ["lookup", ".card:has(.loan-registry-heading) .search, .records .field-search"]
];
function Xi(e, t) {
  return Array.from(document.querySelectorAll(e[t][1])).find(
    (n) => n.getClientRects().length && n.offsetWidth
  );
}
function Yd({
  storageKey: e,
  animated: t = !0,
  loans: n = !1
}) {
  const r = Ud(Qd), l = n ? Kd : Xd, u = n ? "loansStart" : "start", o = e + (n ? ".contracts.1" : ".dashboard.1"), [i, s] = _.useState(() => Qi.getItem(o)), [f, m] = _.useState(-1), [h, p] = _.useState(!1), g = _.useRef(null), A = _.useRef(null), w = _.useRef(null), F = f >= 0, d = l.findIndex(([c]) => c === i);
  function a(c) {
    const v = c === l.length ? "done" : l[c][0];
    try {
      Qi.setItem(o, v);
    } catch {
    }
    s(v), m(c === l.length ? -1 : c);
  }
  return _.useLayoutEffect(() => {
    if (!F || !g.current) return;
    const c = g.current, v = window.scrollY;
    return c.showModal(), () => {
      c.close(), window.scrollTo({ top: v, behavior: "instant" });
    };
  }, [F]), _.useLayoutEffect(() => {
    if (!F) return;
    let c = 0;
    const v = () => {
      const N = Xi(l, f), T = A.current, z = w.current;
      if (p(!N), !N || !T || !z) return;
      const X = N.getBoundingClientRect(), He = Math.min(100, innerHeight * 0.19), _e = z.getBoundingClientRect().top - 16, dn = Math.max(0, _e - He), wl = Math.min(X.height, dn), pn = He + (dn - wl) / 2;
      window.scrollBy({ top: X.top - pn, behavior: "instant" });
      const be = N.getBoundingClientRect(), S = Math.max(window.scrollY === 0 ? 56 : He - 12, be.top), L = Math.max(0, Math.min(_e, be.bottom) - S), P = Math.max(4, be.left), V = Math.min(innerWidth - 4, be.right) - P;
      p(L < 16 || V < 16), Object.assign(T.style, { top: S + "px", left: P + "px", width: V + "px", height: L + "px" });
    }, k = () => {
      cancelAnimationFrame(c), c = requestAnimationFrame(v);
    }, E = new ResizeObserver(k), x = Xi(l, f);
    return x && E.observe(x), w.current && E.observe(w.current), window.addEventListener("resize", k), v(), () => {
      E.disconnect(), cancelAnimationFrame(c), window.removeEventListener("resize", k);
    };
  }, [F, f, l]), _.useEffect(() => {
    if (!F) return;
    const c = () => m(-1);
    return window.addEventListener("hashchange", c), () => window.removeEventListener("hashchange", c);
  }, [F]), /* @__PURE__ */ Z.jsxs(Z.Fragment, { children: [
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "btn se-tour-open", onClick: () => a(d < 0 ? 0 : d), children: r(
      d >= 0 ? n ? "loansResume" : "resume" : i === "done" ? n ? "loansReplay" : "replay" : u
    ) }),
    F && oc.createPortal(
      /* @__PURE__ */ Z.jsxs(
        "dialog",
        {
          className: "se-tour",
          ref: g,
          "aria-label": r(u),
          onCancel: (c) => {
            c.preventDefault(), m(-1);
          },
          onKeyDown: (c) => c.stopPropagation(),
          children: [
            /* @__PURE__ */ Z.jsx("div", { className: "se-tour-mask", ref: A, "data-target": l[f][0], hidden: h }),
            /* @__PURE__ */ Z.jsxs("section", { className: "se-tour-panel", ref: w, children: [
              /* @__PURE__ */ Z.jsxs("div", { "aria-live": "polite", children: [
                /* @__PURE__ */ Z.jsxs("strong", { children: [
                  "SunDi · ",
                  f + 1,
                  " / ",
                  l.length
                ] }),
                /* @__PURE__ */ Z.jsx("progress", { "aria-label": r(u), max: l.length, value: f + 1 }),
                /* @__PURE__ */ Z.jsx(Bd, { animated: t, message: r(h ? "unavailable" : l[f][0]) })
              ] }),
              /* @__PURE__ */ Z.jsxs("div", { className: "se-tour-controls", children: [
                /* @__PURE__ */ Z.jsx("button", { type: "button", "data-walk": "skip", onClick: () => m(-1), children: r("skip") }),
                /* @__PURE__ */ Z.jsx("button", { type: "button", "data-walk": "prev", disabled: f === 0, onClick: () => a(f - 1), children: r("back") }),
                /* @__PURE__ */ Z.jsx("button", { type: "button", "data-walk": "next", onClick: () => a(f + 1), children: r(f === l.length - 1 ? "finish" : "next") })
              ] })
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
let Ki = null, It;
function sc() {
  const e = document.querySelector("#sundi-tour-entry");
  e !== Ki && (Ki = e, It == null || It.unmount(), It = void 0, e && (It = ic(e), It.render(
    /* @__PURE__ */ Z.jsx(
      Yd,
      {
        loans: e.hasAttribute("data-loans"),
        storageKey: "sundi.review.dashboard." + e.dataset.demo
      }
    )
  )));
}
new MutationObserver(sc).observe(document.querySelector("#app"), { childList: !0, subtree: !0 });
sc();
