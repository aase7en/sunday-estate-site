var os = { exports: {} }, il = {}, is = { exports: {} }, F = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nr = Symbol.for("react.element"), Sc = Symbol.for("react.portal"), Cc = Symbol.for("react.fragment"), Ec = Symbol.for("react.strict_mode"), xc = Symbol.for("react.profiler"), Nc = Symbol.for("react.provider"), Tc = Symbol.for("react.context"), Lc = Symbol.for("react.forward_ref"), Pc = Symbol.for("react.suspense"), zc = Symbol.for("react.memo"), jc = Symbol.for("react.lazy"), Ko = Symbol.iterator;
function Fc(e) {
  return e === null || typeof e != "object" ? null : (e = Ko && e[Ko] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ss = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, as = Object.assign, cs = {};
function hn(e, t, n) {
  this.props = e, this.context = t, this.refs = cs, this.updater = n || ss;
}
hn.prototype.isReactComponent = {};
hn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
hn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function fs() {
}
fs.prototype = hn.prototype;
function Bu(e, t, n) {
  this.props = e, this.context = t, this.refs = cs, this.updater = n || ss;
}
var Zu = Bu.prototype = new fs();
Zu.constructor = Bu;
as(Zu, hn.prototype);
Zu.isPureReactComponent = !0;
var Yo = Array.isArray, ds = Object.prototype.hasOwnProperty, Qu = { current: null }, ps = { key: !0, ref: !0, __self: !0, __source: !0 };
function ms(e, t, n) {
  var r, l = {}, u = null, o = null;
  if (t != null) for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (u = "" + t.key), t) ds.call(t, r) && !ps.hasOwnProperty(r) && (l[r] = t[r]);
  var i = arguments.length - 2;
  if (i === 1) l.children = n;
  else if (1 < i) {
    for (var s = Array(i), c = 0; c < i; c++) s[c] = arguments[c + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in i = e.defaultProps, i) l[r] === void 0 && (l[r] = i[r]);
  return { $$typeof: nr, type: e, key: u, ref: o, props: l, _owner: Qu.current };
}
function Mc(e, t) {
  return { $$typeof: nr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Xu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === nr;
}
function Dc(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var qo = /\/+/g;
function El(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Dc("" + e.key) : t.toString(36);
}
function xr(e, t, n, r, l) {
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
        case nr:
        case Sc:
          o = !0;
      }
  }
  if (o) return o = e, l = l(o), e = r === "" ? "." + El(o, 0) : r, Yo(l) ? (n = "", e != null && (n = e.replace(qo, "$&/") + "/"), xr(l, t, n, "", function(c) {
    return c;
  })) : l != null && (Xu(l) && (l = Mc(l, n + (!l.key || o && o.key === l.key ? "" : ("" + l.key).replace(qo, "$&/") + "/") + e)), t.push(l)), 1;
  if (o = 0, r = r === "" ? "." : r + ":", Yo(e)) for (var i = 0; i < e.length; i++) {
    u = e[i];
    var s = r + El(u, i);
    o += xr(u, t, n, s, l);
  }
  else if (s = Fc(e), typeof s == "function") for (e = s.call(e), i = 0; !(u = e.next()).done; ) u = u.value, s = r + El(u, i++), o += xr(u, t, n, s, l);
  else if (u === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return o;
}
function ir(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return xr(e, r, "", "", function(u) {
    return t.call(n, u, l++);
  }), r;
}
function Rc(e) {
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
var me = { current: null }, Nr = { transition: null }, Ic = { ReactCurrentDispatcher: me, ReactCurrentBatchConfig: Nr, ReactCurrentOwner: Qu };
function hs() {
  throw Error("act(...) is not supported in production builds of React.");
}
F.Children = { map: ir, forEach: function(e, t, n) {
  ir(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return ir(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return ir(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Xu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
F.Component = hn;
F.Fragment = Cc;
F.Profiler = xc;
F.PureComponent = Bu;
F.StrictMode = Ec;
F.Suspense = Pc;
F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ic;
F.act = hs;
F.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = as({}, e.props), l = e.key, u = e.ref, o = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (u = t.ref, o = Qu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
    for (s in t) ds.call(t, s) && !ps.hasOwnProperty(s) && (r[s] = t[s] === void 0 && i !== void 0 ? i[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    i = Array(s);
    for (var c = 0; c < s; c++) i[c] = arguments[c + 2];
    r.children = i;
  }
  return { $$typeof: nr, type: e.type, key: l, ref: u, props: r, _owner: o };
};
F.createContext = function(e) {
  return e = { $$typeof: Tc, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Nc, _context: e }, e.Consumer = e;
};
F.createElement = ms;
F.createFactory = function(e) {
  var t = ms.bind(null, e);
  return t.type = e, t;
};
F.createRef = function() {
  return { current: null };
};
F.forwardRef = function(e) {
  return { $$typeof: Lc, render: e };
};
F.isValidElement = Xu;
F.lazy = function(e) {
  return { $$typeof: jc, _payload: { _status: -1, _result: e }, _init: Rc };
};
F.memo = function(e, t) {
  return { $$typeof: zc, type: e, compare: t === void 0 ? null : t };
};
F.startTransition = function(e) {
  var t = Nr.transition;
  Nr.transition = {};
  try {
    e();
  } finally {
    Nr.transition = t;
  }
};
F.unstable_act = hs;
F.useCallback = function(e, t) {
  return me.current.useCallback(e, t);
};
F.useContext = function(e) {
  return me.current.useContext(e);
};
F.useDebugValue = function() {
};
F.useDeferredValue = function(e) {
  return me.current.useDeferredValue(e);
};
F.useEffect = function(e, t) {
  return me.current.useEffect(e, t);
};
F.useId = function() {
  return me.current.useId();
};
F.useImperativeHandle = function(e, t, n) {
  return me.current.useImperativeHandle(e, t, n);
};
F.useInsertionEffect = function(e, t) {
  return me.current.useInsertionEffect(e, t);
};
F.useLayoutEffect = function(e, t) {
  return me.current.useLayoutEffect(e, t);
};
F.useMemo = function(e, t) {
  return me.current.useMemo(e, t);
};
F.useReducer = function(e, t, n) {
  return me.current.useReducer(e, t, n);
};
F.useRef = function(e) {
  return me.current.useRef(e);
};
F.useState = function(e) {
  return me.current.useState(e);
};
F.useSyncExternalStore = function(e, t, n) {
  return me.current.useSyncExternalStore(e, t, n);
};
F.useTransition = function() {
  return me.current.useTransition();
};
F.version = "18.3.1";
is.exports = F;
var b = is.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oc = b, Vc = Symbol.for("react.element"), Uc = Symbol.for("react.fragment"), Hc = Object.prototype.hasOwnProperty, Wc = Oc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Gc = { key: !0, ref: !0, __self: !0, __source: !0 };
function vs(e, t, n) {
  var r, l = {}, u = null, o = null;
  n !== void 0 && (u = "" + n), t.key !== void 0 && (u = "" + t.key), t.ref !== void 0 && (o = t.ref);
  for (r in t) Hc.call(t, r) && !Gc.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Vc, type: e, key: u, ref: o, props: l, _owner: Wc.current };
}
il.Fragment = Uc;
il.jsx = vs;
il.jsxs = vs;
os.exports = il;
var O = os.exports, ys = { exports: {} }, Te = {}, gs = { exports: {} }, As = {};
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
  function t(x, L) {
    var P = x.length;
    x.push(L);
    e: for (; 0 < P; ) {
      var D = P - 1 >>> 1, W = x[D];
      if (0 < l(W, L)) x[D] = L, x[P] = W, P = D;
      else break e;
    }
  }
  function n(x) {
    return x.length === 0 ? null : x[0];
  }
  function r(x) {
    if (x.length === 0) return null;
    var L = x[0], P = x.pop();
    if (P !== L) {
      x[0] = P;
      e: for (var D = 0, W = x.length, ce = W >>> 1; D < ce; ) {
        var ve = 2 * (D + 1) - 1, ut = x[ve], fe = ve + 1, Ie = x[fe];
        if (0 > l(ut, P)) fe < W && 0 > l(Ie, ut) ? (x[D] = Ie, x[fe] = P, D = fe) : (x[D] = ut, x[ve] = P, D = ve);
        else if (fe < W && 0 > l(Ie, P)) x[D] = Ie, x[fe] = P, D = fe;
        else break e;
      }
    }
    return L;
  }
  function l(x, L) {
    var P = x.sortIndex - L.sortIndex;
    return P !== 0 ? P : x.id - L.id;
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
  var s = [], c = [], h = 1, m = null, p = 3, g = !1, A = !1, w = !1, z = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(x) {
    for (var L = n(c); L !== null; ) {
      if (L.callback === null) r(c);
      else if (L.startTime <= x) r(c), L.sortIndex = L.expirationTime, t(s, L);
      else break;
      L = n(c);
    }
  }
  function v(x) {
    if (w = !1, d(x), !A) if (n(s) !== null) A = !0, Re(C);
    else {
      var L = n(c);
      L !== null && Ht(v, L.startTime - x);
    }
  }
  function C(x, L) {
    A = !1, w && (w = !1, f(T), T = -1), g = !0;
    var P = p;
    try {
      for (d(L), m = n(s); m !== null && (!(m.expirationTime > L) || x && !K()); ) {
        var D = m.callback;
        if (typeof D == "function") {
          m.callback = null, p = m.priorityLevel;
          var W = D(m.expirationTime <= L);
          L = e.unstable_now(), typeof W == "function" ? m.callback = W : m === n(s) && r(s), d(L);
        } else r(s);
        m = n(s);
      }
      if (m !== null) var ce = !0;
      else {
        var ve = n(c);
        ve !== null && Ht(v, ve.startTime - L), ce = !1;
      }
      return ce;
    } finally {
      m = null, p = P, g = !1;
    }
  }
  var k = !1, S = null, T = -1, R = 5, E = -1;
  function K() {
    return !(e.unstable_now() - E < R);
  }
  function j() {
    if (S !== null) {
      var x = e.unstable_now();
      E = x;
      var L = !0;
      try {
        L = S(!0, x);
      } finally {
        L ? B() : (k = !1, S = null);
      }
    } else k = !1;
  }
  var B;
  if (typeof a == "function") B = function() {
    a(j);
  };
  else if (typeof MessageChannel < "u") {
    var J = new MessageChannel(), Se = J.port2;
    J.port1.onmessage = j, B = function() {
      Se.postMessage(null);
    };
  } else B = function() {
    z(j, 0);
  };
  function Re(x) {
    S = x, k || (k = !0, B());
  }
  function Ht(x, L) {
    T = z(function() {
      x(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(x) {
    x.callback = null;
  }, e.unstable_continueExecution = function() {
    A || g || (A = !0, Re(C));
  }, e.unstable_forceFrameRate = function(x) {
    0 > x || 125 < x ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : R = 0 < x ? Math.floor(1e3 / x) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(x) {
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
      return x();
    } finally {
      p = P;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(x, L) {
    switch (x) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        x = 3;
    }
    var P = p;
    p = x;
    try {
      return L();
    } finally {
      p = P;
    }
  }, e.unstable_scheduleCallback = function(x, L, P) {
    var D = e.unstable_now();
    switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? D + P : D) : P = D, x) {
      case 1:
        var W = -1;
        break;
      case 2:
        W = 250;
        break;
      case 5:
        W = 1073741823;
        break;
      case 4:
        W = 1e4;
        break;
      default:
        W = 5e3;
    }
    return W = P + W, x = { id: h++, callback: L, priorityLevel: x, startTime: P, expirationTime: W, sortIndex: -1 }, P > D ? (x.sortIndex = P, t(c, x), n(s) === null && x === n(c) && (w ? (f(T), T = -1) : w = !0, Ht(v, P - D))) : (x.sortIndex = W, t(s, x), A || g || (A = !0, Re(C))), x;
  }, e.unstable_shouldYield = K, e.unstable_wrapCallback = function(x) {
    var L = p;
    return function() {
      var P = p;
      p = L;
      try {
        return x.apply(this, arguments);
      } finally {
        p = P;
      }
    };
  };
})(As);
gs.exports = As;
var Bc = gs.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zc = b, Ne = Bc;
function y(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var ws = /* @__PURE__ */ new Set(), Un = {};
function Vt(e, t) {
  sn(e, t), sn(e + "Capture", t);
}
function sn(e, t) {
  for (Un[e] = t, e = 0; e < t.length; e++) ws.add(t[e]);
}
var et = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), _l = Object.prototype.hasOwnProperty, Qc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Jo = {}, _o = {};
function Xc(e) {
  return _l.call(_o, e) ? !0 : _l.call(Jo, e) ? !1 : Qc.test(e) ? _o[e] = !0 : (Jo[e] = !0, !1);
}
function Kc(e, t, n, r) {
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
function Yc(e, t, n, r) {
  if (t === null || typeof t > "u" || Kc(e, t, n, r)) return !0;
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
function he(e, t, n, r, l, u, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = o;
}
var ue = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ue[e] = new he(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ue[t] = new he(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ue[e] = new he(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ue[e] = new he(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ue[e] = new he(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ue[e] = new he(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ue[e] = new he(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ue[e] = new he(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ue[e] = new he(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ku = /[\-:]([a-z])/g;
function Yu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Ku,
    Yu
  );
  ue[t] = new he(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Ku, Yu);
  ue[t] = new he(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Ku, Yu);
  ue[t] = new he(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ue[e] = new he(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ue.xlinkHref = new he("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ue[e] = new he(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function qu(e, t, n, r) {
  var l = ue.hasOwnProperty(t) ? ue[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Yc(t, n, l, r) && (n = null), r || l === null ? Xc(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var lt = Zc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, sr = Symbol.for("react.element"), Bt = Symbol.for("react.portal"), Zt = Symbol.for("react.fragment"), Ju = Symbol.for("react.strict_mode"), bl = Symbol.for("react.profiler"), ks = Symbol.for("react.provider"), Ss = Symbol.for("react.context"), _u = Symbol.for("react.forward_ref"), $l = Symbol.for("react.suspense"), eu = Symbol.for("react.suspense_list"), bu = Symbol.for("react.memo"), it = Symbol.for("react.lazy"), Cs = Symbol.for("react.offscreen"), bo = Symbol.iterator;
function gn(e) {
  return e === null || typeof e != "object" ? null : (e = bo && e[bo] || e["@@iterator"], typeof e == "function" ? e : null);
}
var X = Object.assign, xl;
function Nn(e) {
  if (xl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    xl = t && t[1] || "";
  }
  return `
` + xl + e;
}
var Nl = !1;
function Tl(e, t) {
  if (!e || Nl) return "";
  Nl = !0;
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
      } catch (c) {
        var r = c;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (c) {
        r = c;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (var l = c.stack.split(`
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
    Nl = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Nn(e) : "";
}
function qc(e) {
  switch (e.tag) {
    case 5:
      return Nn(e.type);
    case 16:
      return Nn("Lazy");
    case 13:
      return Nn("Suspense");
    case 19:
      return Nn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Tl(e.type, !1), e;
    case 11:
      return e = Tl(e.type.render, !1), e;
    case 1:
      return e = Tl(e.type, !0), e;
    default:
      return "";
  }
}
function tu(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Zt:
      return "Fragment";
    case Bt:
      return "Portal";
    case bl:
      return "Profiler";
    case Ju:
      return "StrictMode";
    case $l:
      return "Suspense";
    case eu:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ss:
      return (e.displayName || "Context") + ".Consumer";
    case ks:
      return (e._context.displayName || "Context") + ".Provider";
    case _u:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case bu:
      return t = e.displayName || null, t !== null ? t : tu(e.type) || "Memo";
    case it:
      t = e._payload, e = e._init;
      try {
        return tu(e(t));
      } catch {
      }
  }
  return null;
}
function Jc(e) {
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
      return tu(t);
    case 8:
      return t === Ju ? "StrictMode" : "Mode";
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
function kt(e) {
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
function Es(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function _c(e) {
  var t = Es(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function ar(e) {
  e._valueTracker || (e._valueTracker = _c(e));
}
function xs(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Es(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Or(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function nu(e, t) {
  var n = t.checked;
  return X({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function $o(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = kt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Ns(e, t) {
  t = t.checked, t != null && qu(e, "checked", t, !1);
}
function ru(e, t) {
  Ns(e, t);
  var n = kt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? lu(e, t.type, n) : t.hasOwnProperty("defaultValue") && lu(e, t.type, kt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function ei(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function lu(e, t, n) {
  (t !== "number" || Or(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Tn = Array.isArray;
function tn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + kt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function uu(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(y(91));
  return X({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function ti(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(y(92));
      if (Tn(n)) {
        if (1 < n.length) throw Error(y(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: kt(n) };
}
function Ts(e, t) {
  var n = kt(t.value), r = kt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function ni(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Ls(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ou(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Ls(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var cr, Ps = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (cr = cr || document.createElement("div"), cr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = cr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Hn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var zn = {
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
}, bc = ["Webkit", "ms", "Moz", "O"];
Object.keys(zn).forEach(function(e) {
  bc.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), zn[t] = zn[e];
  });
});
function zs(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || zn.hasOwnProperty(e) && zn[e] ? ("" + t).trim() : t + "px";
}
function js(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = zs(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var $c = X({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function iu(e, t) {
  if (t) {
    if ($c[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(y(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(y(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(y(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(y(62));
  }
}
function su(e, t) {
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
var au = null;
function $u(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var cu = null, nn = null, rn = null;
function ri(e) {
  if (e = ur(e)) {
    if (typeof cu != "function") throw Error(y(280));
    var t = e.stateNode;
    t && (t = dl(t), cu(e.stateNode, e.type, t));
  }
}
function Fs(e) {
  nn ? rn ? rn.push(e) : rn = [e] : nn = e;
}
function Ms() {
  if (nn) {
    var e = nn, t = rn;
    if (rn = nn = null, ri(e), t) for (e = 0; e < t.length; e++) ri(t[e]);
  }
}
function Ds(e, t) {
  return e(t);
}
function Rs() {
}
var Ll = !1;
function Is(e, t, n) {
  if (Ll) return e(t, n);
  Ll = !0;
  try {
    return Ds(e, t, n);
  } finally {
    Ll = !1, (nn !== null || rn !== null) && (Rs(), Ms());
  }
}
function Wn(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = dl(n);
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
var fu = !1;
if (et) try {
  var An = {};
  Object.defineProperty(An, "passive", { get: function() {
    fu = !0;
  } }), window.addEventListener("test", An, An), window.removeEventListener("test", An, An);
} catch {
  fu = !1;
}
function ef(e, t, n, r, l, u, o, i, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (h) {
    this.onError(h);
  }
}
var jn = !1, Vr = null, Ur = !1, du = null, tf = { onError: function(e) {
  jn = !0, Vr = e;
} };
function nf(e, t, n, r, l, u, o, i, s) {
  jn = !1, Vr = null, ef.apply(tf, arguments);
}
function rf(e, t, n, r, l, u, o, i, s) {
  if (nf.apply(this, arguments), jn) {
    if (jn) {
      var c = Vr;
      jn = !1, Vr = null;
    } else throw Error(y(198));
    Ur || (Ur = !0, du = c);
  }
}
function Ut(e) {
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
function Os(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function li(e) {
  if (Ut(e) !== e) throw Error(y(188));
}
function lf(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Ut(e), t === null) throw Error(y(188));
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
        if (u === n) return li(l), e;
        if (u === r) return li(l), t;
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
function Vs(e) {
  return e = lf(e), e !== null ? Us(e) : null;
}
function Us(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Us(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Hs = Ne.unstable_scheduleCallback, ui = Ne.unstable_cancelCallback, uf = Ne.unstable_shouldYield, of = Ne.unstable_requestPaint, q = Ne.unstable_now, sf = Ne.unstable_getCurrentPriorityLevel, eo = Ne.unstable_ImmediatePriority, Ws = Ne.unstable_UserBlockingPriority, Hr = Ne.unstable_NormalPriority, af = Ne.unstable_LowPriority, Gs = Ne.unstable_IdlePriority, sl = null, Ke = null;
function cf(e) {
  if (Ke && typeof Ke.onCommitFiberRoot == "function") try {
    Ke.onCommitFiberRoot(sl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var We = Math.clz32 ? Math.clz32 : pf, ff = Math.log, df = Math.LN2;
function pf(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (ff(e) / df | 0) | 0;
}
var fr = 64, dr = 4194304;
function Ln(e) {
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
function Wr(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, u = e.pingedLanes, o = n & 268435455;
  if (o !== 0) {
    var i = o & ~l;
    i !== 0 ? r = Ln(i) : (u &= o, u !== 0 && (r = Ln(u)));
  } else o = n & ~l, o !== 0 ? r = Ln(o) : u !== 0 && (r = Ln(u));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - We(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function mf(e, t) {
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
function hf(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
    var o = 31 - We(u), i = 1 << o, s = l[o];
    s === -1 ? (!(i & n) || i & r) && (l[o] = mf(i, t)) : s <= t && (e.expiredLanes |= i), u &= ~i;
  }
}
function pu(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Bs() {
  var e = fr;
  return fr <<= 1, !(fr & 4194240) && (fr = 64), e;
}
function Pl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function rr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - We(t), e[t] = n;
}
function vf(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - We(n), u = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~u;
  }
}
function to(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - We(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var I = 0;
function Zs(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Qs, no, Xs, Ks, Ys, mu = !1, pr = [], pt = null, mt = null, ht = null, Gn = /* @__PURE__ */ new Map(), Bn = /* @__PURE__ */ new Map(), at = [], yf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function oi(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      pt = null;
      break;
    case "dragenter":
    case "dragleave":
      mt = null;
      break;
    case "mouseover":
    case "mouseout":
      ht = null;
      break;
    case "pointerover":
    case "pointerout":
      Gn.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Bn.delete(t.pointerId);
  }
}
function wn(e, t, n, r, l, u) {
  return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: u, targetContainers: [l] }, t !== null && (t = ur(t), t !== null && no(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function gf(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return pt = wn(pt, e, t, n, r, l), !0;
    case "dragenter":
      return mt = wn(mt, e, t, n, r, l), !0;
    case "mouseover":
      return ht = wn(ht, e, t, n, r, l), !0;
    case "pointerover":
      var u = l.pointerId;
      return Gn.set(u, wn(Gn.get(u) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return u = l.pointerId, Bn.set(u, wn(Bn.get(u) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function qs(e) {
  var t = Lt(e.target);
  if (t !== null) {
    var n = Ut(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Os(n), t !== null) {
          e.blockedOn = t, Ys(e.priority, function() {
            Xs(n);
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
function Tr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = hu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      au = r, n.target.dispatchEvent(r), au = null;
    } else return t = ur(n), t !== null && no(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function ii(e, t, n) {
  Tr(e) && n.delete(t);
}
function Af() {
  mu = !1, pt !== null && Tr(pt) && (pt = null), mt !== null && Tr(mt) && (mt = null), ht !== null && Tr(ht) && (ht = null), Gn.forEach(ii), Bn.forEach(ii);
}
function kn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, mu || (mu = !0, Ne.unstable_scheduleCallback(Ne.unstable_NormalPriority, Af)));
}
function Zn(e) {
  function t(l) {
    return kn(l, e);
  }
  if (0 < pr.length) {
    kn(pr[0], e);
    for (var n = 1; n < pr.length; n++) {
      var r = pr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (pt !== null && kn(pt, e), mt !== null && kn(mt, e), ht !== null && kn(ht, e), Gn.forEach(t), Bn.forEach(t), n = 0; n < at.length; n++) r = at[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < at.length && (n = at[0], n.blockedOn === null); ) qs(n), n.blockedOn === null && at.shift();
}
var ln = lt.ReactCurrentBatchConfig, Gr = !0;
function wf(e, t, n, r) {
  var l = I, u = ln.transition;
  ln.transition = null;
  try {
    I = 1, ro(e, t, n, r);
  } finally {
    I = l, ln.transition = u;
  }
}
function kf(e, t, n, r) {
  var l = I, u = ln.transition;
  ln.transition = null;
  try {
    I = 4, ro(e, t, n, r);
  } finally {
    I = l, ln.transition = u;
  }
}
function ro(e, t, n, r) {
  if (Gr) {
    var l = hu(e, t, n, r);
    if (l === null) Ul(e, t, r, Br, n), oi(e, r);
    else if (gf(l, e, t, n, r)) r.stopPropagation();
    else if (oi(e, r), t & 4 && -1 < yf.indexOf(e)) {
      for (; l !== null; ) {
        var u = ur(l);
        if (u !== null && Qs(u), u = hu(e, t, n, r), u === null && Ul(e, t, r, Br, n), u === l) break;
        l = u;
      }
      l !== null && r.stopPropagation();
    } else Ul(e, t, r, null, n);
  }
}
var Br = null;
function hu(e, t, n, r) {
  if (Br = null, e = $u(r), e = Lt(e), e !== null) if (t = Ut(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Os(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Br = e, null;
}
function Js(e) {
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
      switch (sf()) {
        case eo:
          return 1;
        case Ws:
          return 4;
        case Hr:
        case af:
          return 16;
        case Gs:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var ft = null, lo = null, Lr = null;
function _s() {
  if (Lr) return Lr;
  var e, t = lo, n = t.length, r, l = "value" in ft ? ft.value : ft.textContent, u = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === l[u - r]; r++) ;
  return Lr = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Pr(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function mr() {
  return !0;
}
function si() {
  return !1;
}
function Le(e) {
  function t(n, r, l, u, o) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = u, this.target = o, this.currentTarget = null;
    for (var i in e) e.hasOwnProperty(i) && (n = e[i], this[i] = n ? n(u) : u[i]);
    return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? mr : si, this.isPropagationStopped = si, this;
  }
  return X(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = mr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = mr);
  }, persist: function() {
  }, isPersistent: mr }), t;
}
var vn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, uo = Le(vn), lr = X({}, vn, { view: 0, detail: 0 }), Sf = Le(lr), zl, jl, Sn, al = X({}, lr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: oo, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Sn && (Sn && e.type === "mousemove" ? (zl = e.screenX - Sn.screenX, jl = e.screenY - Sn.screenY) : jl = zl = 0, Sn = e), zl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : jl;
} }), ai = Le(al), Cf = X({}, al, { dataTransfer: 0 }), Ef = Le(Cf), xf = X({}, lr, { relatedTarget: 0 }), Fl = Le(xf), Nf = X({}, vn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tf = Le(Nf), Lf = X({}, vn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Pf = Le(Lf), zf = X({}, vn, { data: 0 }), ci = Le(zf), jf = {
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
}, Ff = {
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
}, Mf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Df(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Mf[e]) ? !!t[e] : !1;
}
function oo() {
  return Df;
}
var Rf = X({}, lr, { key: function(e) {
  if (e.key) {
    var t = jf[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Pr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ff[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: oo, charCode: function(e) {
  return e.type === "keypress" ? Pr(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Pr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), If = Le(Rf), Of = X({}, al, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), fi = Le(Of), Vf = X({}, lr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: oo }), Uf = Le(Vf), Hf = X({}, vn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Wf = Le(Hf), Gf = X({}, al, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Bf = Le(Gf), Zf = [9, 13, 27, 32], io = et && "CompositionEvent" in window, Fn = null;
et && "documentMode" in document && (Fn = document.documentMode);
var Qf = et && "TextEvent" in window && !Fn, bs = et && (!io || Fn && 8 < Fn && 11 >= Fn), di = " ", pi = !1;
function $s(e, t) {
  switch (e) {
    case "keyup":
      return Zf.indexOf(t.keyCode) !== -1;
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
function ea(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Qt = !1;
function Xf(e, t) {
  switch (e) {
    case "compositionend":
      return ea(t);
    case "keypress":
      return t.which !== 32 ? null : (pi = !0, di);
    case "textInput":
      return e = t.data, e === di && pi ? null : e;
    default:
      return null;
  }
}
function Kf(e, t) {
  if (Qt) return e === "compositionend" || !io && $s(e, t) ? (e = _s(), Lr = lo = ft = null, Qt = !1, e) : null;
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
      return bs && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Yf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function mi(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Yf[e.type] : t === "textarea";
}
function ta(e, t, n, r) {
  Fs(r), t = Zr(t, "onChange"), 0 < t.length && (n = new uo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Mn = null, Qn = null;
function qf(e) {
  da(e, 0);
}
function cl(e) {
  var t = Yt(e);
  if (xs(t)) return e;
}
function Jf(e, t) {
  if (e === "change") return t;
}
var na = !1;
if (et) {
  var Ml;
  if (et) {
    var Dl = "oninput" in document;
    if (!Dl) {
      var hi = document.createElement("div");
      hi.setAttribute("oninput", "return;"), Dl = typeof hi.oninput == "function";
    }
    Ml = Dl;
  } else Ml = !1;
  na = Ml && (!document.documentMode || 9 < document.documentMode);
}
function vi() {
  Mn && (Mn.detachEvent("onpropertychange", ra), Qn = Mn = null);
}
function ra(e) {
  if (e.propertyName === "value" && cl(Qn)) {
    var t = [];
    ta(t, Qn, e, $u(e)), Is(qf, t);
  }
}
function _f(e, t, n) {
  e === "focusin" ? (vi(), Mn = t, Qn = n, Mn.attachEvent("onpropertychange", ra)) : e === "focusout" && vi();
}
function bf(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return cl(Qn);
}
function $f(e, t) {
  if (e === "click") return cl(t);
}
function ed(e, t) {
  if (e === "input" || e === "change") return cl(t);
}
function td(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Be = typeof Object.is == "function" ? Object.is : td;
function Xn(e, t) {
  if (Be(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!_l.call(t, l) || !Be(e[l], t[l])) return !1;
  }
  return !0;
}
function yi(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function gi(e, t) {
  var n = yi(e);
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
    n = yi(n);
  }
}
function la(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? la(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function ua() {
  for (var e = window, t = Or(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Or(e.document);
  }
  return t;
}
function so(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function nd(e) {
  var t = ua(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && la(n.ownerDocument.documentElement, n)) {
    if (r !== null && so(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, u = Math.min(r.start, l);
        r = r.end === void 0 ? u : Math.min(r.end, l), !e.extend && u > r && (l = r, r = u, u = l), l = gi(n, u);
        var o = gi(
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
var rd = et && "documentMode" in document && 11 >= document.documentMode, Xt = null, vu = null, Dn = null, yu = !1;
function Ai(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  yu || Xt == null || Xt !== Or(r) || (r = Xt, "selectionStart" in r && so(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Dn && Xn(Dn, r) || (Dn = r, r = Zr(vu, "onSelect"), 0 < r.length && (t = new uo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Xt)));
}
function hr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Kt = { animationend: hr("Animation", "AnimationEnd"), animationiteration: hr("Animation", "AnimationIteration"), animationstart: hr("Animation", "AnimationStart"), transitionend: hr("Transition", "TransitionEnd") }, Rl = {}, oa = {};
et && (oa = document.createElement("div").style, "AnimationEvent" in window || (delete Kt.animationend.animation, delete Kt.animationiteration.animation, delete Kt.animationstart.animation), "TransitionEvent" in window || delete Kt.transitionend.transition);
function fl(e) {
  if (Rl[e]) return Rl[e];
  if (!Kt[e]) return e;
  var t = Kt[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in oa) return Rl[e] = t[n];
  return e;
}
var ia = fl("animationend"), sa = fl("animationiteration"), aa = fl("animationstart"), ca = fl("transitionend"), fa = /* @__PURE__ */ new Map(), wi = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Ct(e, t) {
  fa.set(e, t), Vt(t, [e]);
}
for (var Il = 0; Il < wi.length; Il++) {
  var Ol = wi[Il], ld = Ol.toLowerCase(), ud = Ol[0].toUpperCase() + Ol.slice(1);
  Ct(ld, "on" + ud);
}
Ct(ia, "onAnimationEnd");
Ct(sa, "onAnimationIteration");
Ct(aa, "onAnimationStart");
Ct("dblclick", "onDoubleClick");
Ct("focusin", "onFocus");
Ct("focusout", "onBlur");
Ct(ca, "onTransitionEnd");
sn("onMouseEnter", ["mouseout", "mouseover"]);
sn("onMouseLeave", ["mouseout", "mouseover"]);
sn("onPointerEnter", ["pointerout", "pointerover"]);
sn("onPointerLeave", ["pointerout", "pointerover"]);
Vt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Vt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Vt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Vt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Vt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Vt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Pn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), od = new Set("cancel close invalid load scroll toggle".split(" ").concat(Pn));
function ki(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, rf(r, t, void 0, e), e.currentTarget = null;
}
function da(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var u = void 0;
      if (t) for (var o = r.length - 1; 0 <= o; o--) {
        var i = r[o], s = i.instance, c = i.currentTarget;
        if (i = i.listener, s !== u && l.isPropagationStopped()) break e;
        ki(l, i, c), u = s;
      }
      else for (o = 0; o < r.length; o++) {
        if (i = r[o], s = i.instance, c = i.currentTarget, i = i.listener, s !== u && l.isPropagationStopped()) break e;
        ki(l, i, c), u = s;
      }
    }
  }
  if (Ur) throw e = du, Ur = !1, du = null, e;
}
function U(e, t) {
  var n = t[Su];
  n === void 0 && (n = t[Su] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (pa(t, e, 2, !1), n.add(r));
}
function Vl(e, t, n) {
  var r = 0;
  t && (r |= 4), pa(n, e, r, t);
}
var vr = "_reactListening" + Math.random().toString(36).slice(2);
function Kn(e) {
  if (!e[vr]) {
    e[vr] = !0, ws.forEach(function(n) {
      n !== "selectionchange" && (od.has(n) || Vl(n, !1, e), Vl(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[vr] || (t[vr] = !0, Vl("selectionchange", !1, t));
  }
}
function pa(e, t, n, r) {
  switch (Js(t)) {
    case 1:
      var l = wf;
      break;
    case 4:
      l = kf;
      break;
    default:
      l = ro;
  }
  n = l.bind(null, t, n, e), l = void 0, !fu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Ul(e, t, n, r, l) {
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
        if (o = Lt(i), o === null) return;
        if (s = o.tag, s === 5 || s === 6) {
          r = u = o;
          continue e;
        }
        i = i.parentNode;
      }
    }
    r = r.return;
  }
  Is(function() {
    var c = u, h = $u(n), m = [];
    e: {
      var p = fa.get(e);
      if (p !== void 0) {
        var g = uo, A = e;
        switch (e) {
          case "keypress":
            if (Pr(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = If;
            break;
          case "focusin":
            A = "focus", g = Fl;
            break;
          case "focusout":
            A = "blur", g = Fl;
            break;
          case "beforeblur":
          case "afterblur":
            g = Fl;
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
            g = ai;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = Ef;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = Uf;
            break;
          case ia:
          case sa:
          case aa:
            g = Tf;
            break;
          case ca:
            g = Wf;
            break;
          case "scroll":
            g = Sf;
            break;
          case "wheel":
            g = Bf;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = Pf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = fi;
        }
        var w = (t & 4) !== 0, z = !w && e === "scroll", f = w ? p !== null ? p + "Capture" : null : p;
        w = [];
        for (var a = c, d; a !== null; ) {
          d = a;
          var v = d.stateNode;
          if (d.tag === 5 && v !== null && (d = v, f !== null && (v = Wn(a, f), v != null && w.push(Yn(a, v, d)))), z) break;
          a = a.return;
        }
        0 < w.length && (p = new g(p, A, null, n, h), m.push({ event: p, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", p && n !== au && (A = n.relatedTarget || n.fromElement) && (Lt(A) || A[tt])) break e;
        if ((g || p) && (p = h.window === h ? h : (p = h.ownerDocument) ? p.defaultView || p.parentWindow : window, g ? (A = n.relatedTarget || n.toElement, g = c, A = A ? Lt(A) : null, A !== null && (z = Ut(A), A !== z || A.tag !== 5 && A.tag !== 6) && (A = null)) : (g = null, A = c), g !== A)) {
          if (w = ai, v = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (w = fi, v = "onPointerLeave", f = "onPointerEnter", a = "pointer"), z = g == null ? p : Yt(g), d = A == null ? p : Yt(A), p = new w(v, a + "leave", g, n, h), p.target = z, p.relatedTarget = d, v = null, Lt(h) === c && (w = new w(f, a + "enter", A, n, h), w.target = d, w.relatedTarget = z, v = w), z = v, g && A) t: {
            for (w = g, f = A, a = 0, d = w; d; d = Wt(d)) a++;
            for (d = 0, v = f; v; v = Wt(v)) d++;
            for (; 0 < a - d; ) w = Wt(w), a--;
            for (; 0 < d - a; ) f = Wt(f), d--;
            for (; a--; ) {
              if (w === f || f !== null && w === f.alternate) break t;
              w = Wt(w), f = Wt(f);
            }
            w = null;
          }
          else w = null;
          g !== null && Si(m, p, g, w, !1), A !== null && z !== null && Si(m, z, A, w, !0);
        }
      }
      e: {
        if (p = c ? Yt(c) : window, g = p.nodeName && p.nodeName.toLowerCase(), g === "select" || g === "input" && p.type === "file") var C = Jf;
        else if (mi(p)) if (na) C = ed;
        else {
          C = bf;
          var k = _f;
        }
        else (g = p.nodeName) && g.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (C = $f);
        if (C && (C = C(e, c))) {
          ta(m, C, n, h);
          break e;
        }
        k && k(e, p, c), e === "focusout" && (k = p._wrapperState) && k.controlled && p.type === "number" && lu(p, "number", p.value);
      }
      switch (k = c ? Yt(c) : window, e) {
        case "focusin":
          (mi(k) || k.contentEditable === "true") && (Xt = k, vu = c, Dn = null);
          break;
        case "focusout":
          Dn = vu = Xt = null;
          break;
        case "mousedown":
          yu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          yu = !1, Ai(m, n, h);
          break;
        case "selectionchange":
          if (rd) break;
        case "keydown":
        case "keyup":
          Ai(m, n, h);
      }
      var S;
      if (io) e: {
        switch (e) {
          case "compositionstart":
            var T = "onCompositionStart";
            break e;
          case "compositionend":
            T = "onCompositionEnd";
            break e;
          case "compositionupdate":
            T = "onCompositionUpdate";
            break e;
        }
        T = void 0;
      }
      else Qt ? $s(e, n) && (T = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      T && (bs && n.locale !== "ko" && (Qt || T !== "onCompositionStart" ? T === "onCompositionEnd" && Qt && (S = _s()) : (ft = h, lo = "value" in ft ? ft.value : ft.textContent, Qt = !0)), k = Zr(c, T), 0 < k.length && (T = new ci(T, e, null, n, h), m.push({ event: T, listeners: k }), S ? T.data = S : (S = ea(n), S !== null && (T.data = S)))), (S = Qf ? Xf(e, n) : Kf(e, n)) && (c = Zr(c, "onBeforeInput"), 0 < c.length && (h = new ci("onBeforeInput", "beforeinput", null, n, h), m.push({ event: h, listeners: c }), h.data = S));
    }
    da(m, t);
  });
}
function Yn(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Zr(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, u = l.stateNode;
    l.tag === 5 && u !== null && (l = u, u = Wn(e, n), u != null && r.unshift(Yn(e, u, l)), u = Wn(e, t), u != null && r.push(Yn(e, u, l))), e = e.return;
  }
  return r;
}
function Wt(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Si(e, t, n, r, l) {
  for (var u = t._reactName, o = []; n !== null && n !== r; ) {
    var i = n, s = i.alternate, c = i.stateNode;
    if (s !== null && s === r) break;
    i.tag === 5 && c !== null && (i = c, l ? (s = Wn(n, u), s != null && o.unshift(Yn(n, s, i))) : l || (s = Wn(n, u), s != null && o.push(Yn(n, s, i)))), n = n.return;
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var id = /\r\n?/g, sd = /\u0000|\uFFFD/g;
function Ci(e) {
  return (typeof e == "string" ? e : "" + e).replace(id, `
`).replace(sd, "");
}
function yr(e, t, n) {
  if (t = Ci(t), Ci(e) !== t && n) throw Error(y(425));
}
function Qr() {
}
var gu = null, Au = null;
function wu(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var ku = typeof setTimeout == "function" ? setTimeout : void 0, ad = typeof clearTimeout == "function" ? clearTimeout : void 0, Ei = typeof Promise == "function" ? Promise : void 0, cd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ei < "u" ? function(e) {
  return Ei.resolve(null).then(e).catch(fd);
} : ku;
function fd(e) {
  setTimeout(function() {
    throw e;
  });
}
function Hl(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), Zn(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  Zn(t);
}
function vt(e) {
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
function xi(e) {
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
var yn = Math.random().toString(36).slice(2), Xe = "__reactFiber$" + yn, qn = "__reactProps$" + yn, tt = "__reactContainer$" + yn, Su = "__reactEvents$" + yn, dd = "__reactListeners$" + yn, pd = "__reactHandles$" + yn;
function Lt(e) {
  var t = e[Xe];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[tt] || n[Xe]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = xi(e); e !== null; ) {
        if (n = e[Xe]) return n;
        e = xi(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function ur(e) {
  return e = e[Xe] || e[tt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Yt(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(y(33));
}
function dl(e) {
  return e[qn] || null;
}
var Cu = [], qt = -1;
function Et(e) {
  return { current: e };
}
function H(e) {
  0 > qt || (e.current = Cu[qt], Cu[qt] = null, qt--);
}
function V(e, t) {
  qt++, Cu[qt] = e.current, e.current = t;
}
var St = {}, ae = Et(St), Ae = Et(!1), Mt = St;
function an(e, t) {
  var n = e.type.contextTypes;
  if (!n) return St;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, u;
  for (u in n) l[u] = t[u];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function we(e) {
  return e = e.childContextTypes, e != null;
}
function Xr() {
  H(Ae), H(ae);
}
function Ni(e, t, n) {
  if (ae.current !== St) throw Error(y(168));
  V(ae, t), V(Ae, n);
}
function ma(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(y(108, Jc(e) || "Unknown", l));
  return X({}, n, r);
}
function Kr(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || St, Mt = ae.current, V(ae, e), V(Ae, Ae.current), !0;
}
function Ti(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(y(169));
  n ? (e = ma(e, t, Mt), r.__reactInternalMemoizedMergedChildContext = e, H(Ae), H(ae), V(ae, e)) : H(Ae), V(Ae, n);
}
var Je = null, pl = !1, Wl = !1;
function ha(e) {
  Je === null ? Je = [e] : Je.push(e);
}
function md(e) {
  pl = !0, ha(e);
}
function xt() {
  if (!Wl && Je !== null) {
    Wl = !0;
    var e = 0, t = I;
    try {
      var n = Je;
      for (I = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Je = null, pl = !1;
    } catch (l) {
      throw Je !== null && (Je = Je.slice(e + 1)), Hs(eo, xt), l;
    } finally {
      I = t, Wl = !1;
    }
  }
  return null;
}
var Jt = [], _t = 0, Yr = null, qr = 0, Pe = [], ze = 0, Dt = null, _e = 1, be = "";
function Nt(e, t) {
  Jt[_t++] = qr, Jt[_t++] = Yr, Yr = e, qr = t;
}
function va(e, t, n) {
  Pe[ze++] = _e, Pe[ze++] = be, Pe[ze++] = Dt, Dt = e;
  var r = _e;
  e = be;
  var l = 32 - We(r) - 1;
  r &= ~(1 << l), n += 1;
  var u = 32 - We(t) + l;
  if (30 < u) {
    var o = l - l % 5;
    u = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, _e = 1 << 32 - We(t) + l | n << l | r, be = u + e;
  } else _e = 1 << u | n << l | r, be = e;
}
function ao(e) {
  e.return !== null && (Nt(e, 1), va(e, 1, 0));
}
function co(e) {
  for (; e === Yr; ) Yr = Jt[--_t], Jt[_t] = null, qr = Jt[--_t], Jt[_t] = null;
  for (; e === Dt; ) Dt = Pe[--ze], Pe[ze] = null, be = Pe[--ze], Pe[ze] = null, _e = Pe[--ze], Pe[ze] = null;
}
var xe = null, Ee = null, G = !1, He = null;
function ya(e, t) {
  var n = je(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Li(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, xe = e, Ee = vt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, xe = e, Ee = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Dt !== null ? { id: _e, overflow: be } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = je(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, xe = e, Ee = null, !0) : !1;
    default:
      return !1;
  }
}
function Eu(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function xu(e) {
  if (G) {
    var t = Ee;
    if (t) {
      var n = t;
      if (!Li(e, t)) {
        if (Eu(e)) throw Error(y(418));
        t = vt(n.nextSibling);
        var r = xe;
        t && Li(e, t) ? ya(r, n) : (e.flags = e.flags & -4097 | 2, G = !1, xe = e);
      }
    } else {
      if (Eu(e)) throw Error(y(418));
      e.flags = e.flags & -4097 | 2, G = !1, xe = e;
    }
  }
}
function Pi(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  xe = e;
}
function gr(e) {
  if (e !== xe) return !1;
  if (!G) return Pi(e), G = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !wu(e.type, e.memoizedProps)), t && (t = Ee)) {
    if (Eu(e)) throw ga(), Error(y(418));
    for (; t; ) ya(e, t), t = vt(t.nextSibling);
  }
  if (Pi(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(y(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ee = vt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ee = null;
    }
  } else Ee = xe ? vt(e.stateNode.nextSibling) : null;
  return !0;
}
function ga() {
  for (var e = Ee; e; ) e = vt(e.nextSibling);
}
function cn() {
  Ee = xe = null, G = !1;
}
function fo(e) {
  He === null ? He = [e] : He.push(e);
}
var hd = lt.ReactCurrentBatchConfig;
function Cn(e, t, n) {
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
function Ar(e, t) {
  throw e = Object.prototype.toString.call(t), Error(y(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function zi(e) {
  var t = e._init;
  return t(e._payload);
}
function Aa(e) {
  function t(f, a) {
    if (e) {
      var d = f.deletions;
      d === null ? (f.deletions = [a], f.flags |= 16) : d.push(a);
    }
  }
  function n(f, a) {
    if (!e) return null;
    for (; a !== null; ) t(f, a), a = a.sibling;
    return null;
  }
  function r(f, a) {
    for (f = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? f.set(a.key, a) : f.set(a.index, a), a = a.sibling;
    return f;
  }
  function l(f, a) {
    return f = wt(f, a), f.index = 0, f.sibling = null, f;
  }
  function u(f, a, d) {
    return f.index = d, e ? (d = f.alternate, d !== null ? (d = d.index, d < a ? (f.flags |= 2, a) : d) : (f.flags |= 2, a)) : (f.flags |= 1048576, a);
  }
  function o(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function i(f, a, d, v) {
    return a === null || a.tag !== 6 ? (a = Yl(d, f.mode, v), a.return = f, a) : (a = l(a, d), a.return = f, a);
  }
  function s(f, a, d, v) {
    var C = d.type;
    return C === Zt ? h(f, a, d.props.children, v, d.key) : a !== null && (a.elementType === C || typeof C == "object" && C !== null && C.$$typeof === it && zi(C) === a.type) ? (v = l(a, d.props), v.ref = Cn(f, a, d), v.return = f, v) : (v = Ir(d.type, d.key, d.props, null, f.mode, v), v.ref = Cn(f, a, d), v.return = f, v);
  }
  function c(f, a, d, v) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== d.containerInfo || a.stateNode.implementation !== d.implementation ? (a = ql(d, f.mode, v), a.return = f, a) : (a = l(a, d.children || []), a.return = f, a);
  }
  function h(f, a, d, v, C) {
    return a === null || a.tag !== 7 ? (a = Ft(d, f.mode, v, C), a.return = f, a) : (a = l(a, d), a.return = f, a);
  }
  function m(f, a, d) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = Yl("" + a, f.mode, d), a.return = f, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case sr:
          return d = Ir(a.type, a.key, a.props, null, f.mode, d), d.ref = Cn(f, null, a), d.return = f, d;
        case Bt:
          return a = ql(a, f.mode, d), a.return = f, a;
        case it:
          var v = a._init;
          return m(f, v(a._payload), d);
      }
      if (Tn(a) || gn(a)) return a = Ft(a, f.mode, d, null), a.return = f, a;
      Ar(f, a);
    }
    return null;
  }
  function p(f, a, d, v) {
    var C = a !== null ? a.key : null;
    if (typeof d == "string" && d !== "" || typeof d == "number") return C !== null ? null : i(f, a, "" + d, v);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case sr:
          return d.key === C ? s(f, a, d, v) : null;
        case Bt:
          return d.key === C ? c(f, a, d, v) : null;
        case it:
          return C = d._init, p(
            f,
            a,
            C(d._payload),
            v
          );
      }
      if (Tn(d) || gn(d)) return C !== null ? null : h(f, a, d, v, null);
      Ar(f, d);
    }
    return null;
  }
  function g(f, a, d, v, C) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return f = f.get(d) || null, i(a, f, "" + v, C);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case sr:
          return f = f.get(v.key === null ? d : v.key) || null, s(a, f, v, C);
        case Bt:
          return f = f.get(v.key === null ? d : v.key) || null, c(a, f, v, C);
        case it:
          var k = v._init;
          return g(f, a, d, k(v._payload), C);
      }
      if (Tn(v) || gn(v)) return f = f.get(d) || null, h(a, f, v, C, null);
      Ar(a, v);
    }
    return null;
  }
  function A(f, a, d, v) {
    for (var C = null, k = null, S = a, T = a = 0, R = null; S !== null && T < d.length; T++) {
      S.index > T ? (R = S, S = null) : R = S.sibling;
      var E = p(f, S, d[T], v);
      if (E === null) {
        S === null && (S = R);
        break;
      }
      e && S && E.alternate === null && t(f, S), a = u(E, a, T), k === null ? C = E : k.sibling = E, k = E, S = R;
    }
    if (T === d.length) return n(f, S), G && Nt(f, T), C;
    if (S === null) {
      for (; T < d.length; T++) S = m(f, d[T], v), S !== null && (a = u(S, a, T), k === null ? C = S : k.sibling = S, k = S);
      return G && Nt(f, T), C;
    }
    for (S = r(f, S); T < d.length; T++) R = g(S, f, T, d[T], v), R !== null && (e && R.alternate !== null && S.delete(R.key === null ? T : R.key), a = u(R, a, T), k === null ? C = R : k.sibling = R, k = R);
    return e && S.forEach(function(K) {
      return t(f, K);
    }), G && Nt(f, T), C;
  }
  function w(f, a, d, v) {
    var C = gn(d);
    if (typeof C != "function") throw Error(y(150));
    if (d = C.call(d), d == null) throw Error(y(151));
    for (var k = C = null, S = a, T = a = 0, R = null, E = d.next(); S !== null && !E.done; T++, E = d.next()) {
      S.index > T ? (R = S, S = null) : R = S.sibling;
      var K = p(f, S, E.value, v);
      if (K === null) {
        S === null && (S = R);
        break;
      }
      e && S && K.alternate === null && t(f, S), a = u(K, a, T), k === null ? C = K : k.sibling = K, k = K, S = R;
    }
    if (E.done) return n(
      f,
      S
    ), G && Nt(f, T), C;
    if (S === null) {
      for (; !E.done; T++, E = d.next()) E = m(f, E.value, v), E !== null && (a = u(E, a, T), k === null ? C = E : k.sibling = E, k = E);
      return G && Nt(f, T), C;
    }
    for (S = r(f, S); !E.done; T++, E = d.next()) E = g(S, f, T, E.value, v), E !== null && (e && E.alternate !== null && S.delete(E.key === null ? T : E.key), a = u(E, a, T), k === null ? C = E : k.sibling = E, k = E);
    return e && S.forEach(function(j) {
      return t(f, j);
    }), G && Nt(f, T), C;
  }
  function z(f, a, d, v) {
    if (typeof d == "object" && d !== null && d.type === Zt && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case sr:
          e: {
            for (var C = d.key, k = a; k !== null; ) {
              if (k.key === C) {
                if (C = d.type, C === Zt) {
                  if (k.tag === 7) {
                    n(f, k.sibling), a = l(k, d.props.children), a.return = f, f = a;
                    break e;
                  }
                } else if (k.elementType === C || typeof C == "object" && C !== null && C.$$typeof === it && zi(C) === k.type) {
                  n(f, k.sibling), a = l(k, d.props), a.ref = Cn(f, k, d), a.return = f, f = a;
                  break e;
                }
                n(f, k);
                break;
              } else t(f, k);
              k = k.sibling;
            }
            d.type === Zt ? (a = Ft(d.props.children, f.mode, v, d.key), a.return = f, f = a) : (v = Ir(d.type, d.key, d.props, null, f.mode, v), v.ref = Cn(f, a, d), v.return = f, f = v);
          }
          return o(f);
        case Bt:
          e: {
            for (k = d.key; a !== null; ) {
              if (a.key === k) if (a.tag === 4 && a.stateNode.containerInfo === d.containerInfo && a.stateNode.implementation === d.implementation) {
                n(f, a.sibling), a = l(a, d.children || []), a.return = f, f = a;
                break e;
              } else {
                n(f, a);
                break;
              }
              else t(f, a);
              a = a.sibling;
            }
            a = ql(d, f.mode, v), a.return = f, f = a;
          }
          return o(f);
        case it:
          return k = d._init, z(f, a, k(d._payload), v);
      }
      if (Tn(d)) return A(f, a, d, v);
      if (gn(d)) return w(f, a, d, v);
      Ar(f, d);
    }
    return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, a !== null && a.tag === 6 ? (n(f, a.sibling), a = l(a, d), a.return = f, f = a) : (n(f, a), a = Yl(d, f.mode, v), a.return = f, f = a), o(f)) : n(f, a);
  }
  return z;
}
var fn = Aa(!0), wa = Aa(!1), Jr = Et(null), _r = null, bt = null, po = null;
function mo() {
  po = bt = _r = null;
}
function ho(e) {
  var t = Jr.current;
  H(Jr), e._currentValue = t;
}
function Nu(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function un(e, t) {
  _r = e, po = bt = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (ge = !0), e.firstContext = null);
}
function Me(e) {
  var t = e._currentValue;
  if (po !== e) if (e = { context: e, memoizedValue: t, next: null }, bt === null) {
    if (_r === null) throw Error(y(308));
    bt = e, _r.dependencies = { lanes: 0, firstContext: e };
  } else bt = bt.next = e;
  return t;
}
var Pt = null;
function vo(e) {
  Pt === null ? Pt = [e] : Pt.push(e);
}
function ka(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, vo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, nt(e, r);
}
function nt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var st = !1;
function yo(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Sa(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function $e(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function yt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, M & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, nt(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, vo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, nt(e, n);
}
function zr(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, to(e, n);
  }
}
function ji(e, t) {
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
function br(e, t, n, r) {
  var l = e.updateQueue;
  st = !1;
  var u = l.firstBaseUpdate, o = l.lastBaseUpdate, i = l.shared.pending;
  if (i !== null) {
    l.shared.pending = null;
    var s = i, c = s.next;
    s.next = null, o === null ? u = c : o.next = c, o = s;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, i = h.lastBaseUpdate, i !== o && (i === null ? h.firstBaseUpdate = c : i.next = c, h.lastBaseUpdate = s));
  }
  if (u !== null) {
    var m = l.baseState;
    o = 0, h = c = s = null, i = u;
    do {
      var p = i.lane, g = i.eventTime;
      if ((r & p) === p) {
        h !== null && (h = h.next = {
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
                m = A.call(g, m, p);
                break e;
              }
              m = A;
              break e;
            case 3:
              A.flags = A.flags & -65537 | 128;
            case 0:
              if (A = w.payload, p = typeof A == "function" ? A.call(g, m, p) : A, p == null) break e;
              m = X({}, m, p);
              break e;
            case 2:
              st = !0;
          }
        }
        i.callback !== null && i.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [i] : p.push(i));
      } else g = { eventTime: g, lane: p, tag: i.tag, payload: i.payload, callback: i.callback, next: null }, h === null ? (c = h = g, s = m) : h = h.next = g, o |= p;
      if (i = i.next, i === null) {
        if (i = l.shared.pending, i === null) break;
        p = i, i = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (h === null && (s = m), l.baseState = s, l.firstBaseUpdate = c, l.lastBaseUpdate = h, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        o |= l.lane, l = l.next;
      while (l !== t);
    } else u === null && (l.shared.lanes = 0);
    It |= o, e.lanes = o, e.memoizedState = m;
  }
}
function Fi(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(y(191, l));
      l.call(r);
    }
  }
}
var or = {}, Ye = Et(or), Jn = Et(or), _n = Et(or);
function zt(e) {
  if (e === or) throw Error(y(174));
  return e;
}
function go(e, t) {
  switch (V(_n, t), V(Jn, e), V(Ye, or), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ou(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ou(t, e);
  }
  H(Ye), V(Ye, t);
}
function dn() {
  H(Ye), H(Jn), H(_n);
}
function Ca(e) {
  zt(_n.current);
  var t = zt(Ye.current), n = ou(t, e.type);
  t !== n && (V(Jn, e), V(Ye, n));
}
function Ao(e) {
  Jn.current === e && (H(Ye), H(Jn));
}
var Z = Et(0);
function $r(e) {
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
var Gl = [];
function wo() {
  for (var e = 0; e < Gl.length; e++) Gl[e]._workInProgressVersionPrimary = null;
  Gl.length = 0;
}
var jr = lt.ReactCurrentDispatcher, Bl = lt.ReactCurrentBatchConfig, Rt = 0, Q = null, $ = null, te = null, el = !1, Rn = !1, bn = 0, vd = 0;
function oe() {
  throw Error(y(321));
}
function ko(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Be(e[n], t[n])) return !1;
  return !0;
}
function So(e, t, n, r, l, u) {
  if (Rt = u, Q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, jr.current = e === null || e.memoizedState === null ? wd : kd, e = n(r, l), Rn) {
    u = 0;
    do {
      if (Rn = !1, bn = 0, 25 <= u) throw Error(y(301));
      u += 1, te = $ = null, t.updateQueue = null, jr.current = Sd, e = n(r, l);
    } while (Rn);
  }
  if (jr.current = tl, t = $ !== null && $.next !== null, Rt = 0, te = $ = Q = null, el = !1, t) throw Error(y(300));
  return e;
}
function Co() {
  var e = bn !== 0;
  return bn = 0, e;
}
function Qe() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return te === null ? Q.memoizedState = te = e : te = te.next = e, te;
}
function De() {
  if ($ === null) {
    var e = Q.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = $.next;
  var t = te === null ? Q.memoizedState : te.next;
  if (t !== null) te = t, $ = e;
  else {
    if (e === null) throw Error(y(310));
    $ = e, e = { memoizedState: $.memoizedState, baseState: $.baseState, baseQueue: $.baseQueue, queue: $.queue, next: null }, te === null ? Q.memoizedState = te = e : te = te.next = e;
  }
  return te;
}
function $n(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Zl(e) {
  var t = De(), n = t.queue;
  if (n === null) throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = $, l = r.baseQueue, u = n.pending;
  if (u !== null) {
    if (l !== null) {
      var o = l.next;
      l.next = u.next, u.next = o;
    }
    r.baseQueue = l = u, n.pending = null;
  }
  if (l !== null) {
    u = l.next, r = r.baseState;
    var i = o = null, s = null, c = u;
    do {
      var h = c.lane;
      if ((Rt & h) === h) s !== null && (s = s.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var m = {
          lane: h,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        s === null ? (i = s = m, o = r) : s = s.next = m, Q.lanes |= h, It |= h;
      }
      c = c.next;
    } while (c !== null && c !== u);
    s === null ? o = r : s.next = i, Be(r, t.memoizedState) || (ge = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      u = l.lane, Q.lanes |= u, It |= u, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ql(e) {
  var t = De(), n = t.queue;
  if (n === null) throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, u = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var o = l = l.next;
    do
      u = e(u, o.action), o = o.next;
    while (o !== l);
    Be(u, t.memoizedState) || (ge = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
  }
  return [u, r];
}
function Ea() {
}
function xa(e, t) {
  var n = Q, r = De(), l = t(), u = !Be(r.memoizedState, l);
  if (u && (r.memoizedState = l, ge = !0), r = r.queue, Eo(La.bind(null, n, r, e), [e]), r.getSnapshot !== t || u || te !== null && te.memoizedState.tag & 1) {
    if (n.flags |= 2048, er(9, Ta.bind(null, n, r, l, t), void 0, null), ne === null) throw Error(y(349));
    Rt & 30 || Na(n, t, l);
  }
  return l;
}
function Na(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Q.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Q.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Ta(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Pa(t) && za(e);
}
function La(e, t, n) {
  return n(function() {
    Pa(t) && za(e);
  });
}
function Pa(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Be(e, n);
  } catch {
    return !0;
  }
}
function za(e) {
  var t = nt(e, 1);
  t !== null && Ge(t, e, 1, -1);
}
function Mi(e) {
  var t = Qe();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $n, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ad.bind(null, Q, e), [t.memoizedState, e];
}
function er(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Q.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Q.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function ja() {
  return De().memoizedState;
}
function Fr(e, t, n, r) {
  var l = Qe();
  Q.flags |= e, l.memoizedState = er(1 | t, n, void 0, r === void 0 ? null : r);
}
function ml(e, t, n, r) {
  var l = De();
  r = r === void 0 ? null : r;
  var u = void 0;
  if ($ !== null) {
    var o = $.memoizedState;
    if (u = o.destroy, r !== null && ko(r, o.deps)) {
      l.memoizedState = er(t, n, u, r);
      return;
    }
  }
  Q.flags |= e, l.memoizedState = er(1 | t, n, u, r);
}
function Di(e, t) {
  return Fr(8390656, 8, e, t);
}
function Eo(e, t) {
  return ml(2048, 8, e, t);
}
function Fa(e, t) {
  return ml(4, 2, e, t);
}
function Ma(e, t) {
  return ml(4, 4, e, t);
}
function Da(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Ra(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ml(4, 4, Da.bind(null, t, e), n);
}
function xo() {
}
function Ia(e, t) {
  var n = De();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ko(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Oa(e, t) {
  var n = De();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ko(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Va(e, t, n) {
  return Rt & 21 ? (Be(n, t) || (n = Bs(), Q.lanes |= n, It |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, ge = !0), e.memoizedState = n);
}
function yd(e, t) {
  var n = I;
  I = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Bl.transition;
  Bl.transition = {};
  try {
    e(!1), t();
  } finally {
    I = n, Bl.transition = r;
  }
}
function Ua() {
  return De().memoizedState;
}
function gd(e, t, n) {
  var r = At(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ha(e)) Wa(t, n);
  else if (n = ka(e, t, n, r), n !== null) {
    var l = pe();
    Ge(n, e, r, l), Ga(n, t, r);
  }
}
function Ad(e, t, n) {
  var r = At(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Ha(e)) Wa(t, l);
  else {
    var u = e.alternate;
    if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
      var o = t.lastRenderedState, i = u(o, n);
      if (l.hasEagerState = !0, l.eagerState = i, Be(i, o)) {
        var s = t.interleaved;
        s === null ? (l.next = l, vo(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = ka(e, t, l, r), n !== null && (l = pe(), Ge(n, e, r, l), Ga(n, t, r));
  }
}
function Ha(e) {
  var t = e.alternate;
  return e === Q || t !== null && t === Q;
}
function Wa(e, t) {
  Rn = el = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Ga(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, to(e, n);
  }
}
var tl = { readContext: Me, useCallback: oe, useContext: oe, useEffect: oe, useImperativeHandle: oe, useInsertionEffect: oe, useLayoutEffect: oe, useMemo: oe, useReducer: oe, useRef: oe, useState: oe, useDebugValue: oe, useDeferredValue: oe, useTransition: oe, useMutableSource: oe, useSyncExternalStore: oe, useId: oe, unstable_isNewReconciler: !1 }, wd = { readContext: Me, useCallback: function(e, t) {
  return Qe().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Me, useEffect: Di, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Fr(
    4194308,
    4,
    Da.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Fr(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Fr(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Qe();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Qe();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = gd.bind(null, Q, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Qe();
  return e = { current: e }, t.memoizedState = e;
}, useState: Mi, useDebugValue: xo, useDeferredValue: function(e) {
  return Qe().memoizedState = e;
}, useTransition: function() {
  var e = Mi(!1), t = e[0];
  return e = yd.bind(null, e[1]), Qe().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Q, l = Qe();
  if (G) {
    if (n === void 0) throw Error(y(407));
    n = n();
  } else {
    if (n = t(), ne === null) throw Error(y(349));
    Rt & 30 || Na(r, t, n);
  }
  l.memoizedState = n;
  var u = { value: n, getSnapshot: t };
  return l.queue = u, Di(La.bind(
    null,
    r,
    u,
    e
  ), [e]), r.flags |= 2048, er(9, Ta.bind(null, r, u, n, t), void 0, null), n;
}, useId: function() {
  var e = Qe(), t = ne.identifierPrefix;
  if (G) {
    var n = be, r = _e;
    n = (r & ~(1 << 32 - We(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = bn++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = vd++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, kd = {
  readContext: Me,
  useCallback: Ia,
  useContext: Me,
  useEffect: Eo,
  useImperativeHandle: Ra,
  useInsertionEffect: Fa,
  useLayoutEffect: Ma,
  useMemo: Oa,
  useReducer: Zl,
  useRef: ja,
  useState: function() {
    return Zl($n);
  },
  useDebugValue: xo,
  useDeferredValue: function(e) {
    var t = De();
    return Va(t, $.memoizedState, e);
  },
  useTransition: function() {
    var e = Zl($n)[0], t = De().memoizedState;
    return [e, t];
  },
  useMutableSource: Ea,
  useSyncExternalStore: xa,
  useId: Ua,
  unstable_isNewReconciler: !1
}, Sd = { readContext: Me, useCallback: Ia, useContext: Me, useEffect: Eo, useImperativeHandle: Ra, useInsertionEffect: Fa, useLayoutEffect: Ma, useMemo: Oa, useReducer: Ql, useRef: ja, useState: function() {
  return Ql($n);
}, useDebugValue: xo, useDeferredValue: function(e) {
  var t = De();
  return $ === null ? t.memoizedState = e : Va(t, $.memoizedState, e);
}, useTransition: function() {
  var e = Ql($n)[0], t = De().memoizedState;
  return [e, t];
}, useMutableSource: Ea, useSyncExternalStore: xa, useId: Ua, unstable_isNewReconciler: !1 };
function Ve(e, t) {
  if (e && e.defaultProps) {
    t = X({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Tu(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : X({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var hl = { isMounted: function(e) {
  return (e = e._reactInternals) ? Ut(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = pe(), l = At(e), u = $e(r, l);
  u.payload = t, n != null && (u.callback = n), t = yt(e, u, l), t !== null && (Ge(t, e, l, r), zr(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = pe(), l = At(e), u = $e(r, l);
  u.tag = 1, u.payload = t, n != null && (u.callback = n), t = yt(e, u, l), t !== null && (Ge(t, e, l, r), zr(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = pe(), r = At(e), l = $e(n, r);
  l.tag = 2, t != null && (l.callback = t), t = yt(e, l, r), t !== null && (Ge(t, e, r, n), zr(t, e, r));
} };
function Ri(e, t, n, r, l, u, o) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, o) : t.prototype && t.prototype.isPureReactComponent ? !Xn(n, r) || !Xn(l, u) : !0;
}
function Ba(e, t, n) {
  var r = !1, l = St, u = t.contextType;
  return typeof u == "object" && u !== null ? u = Me(u) : (l = we(t) ? Mt : ae.current, r = t.contextTypes, u = (r = r != null) ? an(e, l) : St), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = hl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
}
function Ii(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && hl.enqueueReplaceState(t, t.state, null);
}
function Lu(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, yo(e);
  var u = t.contextType;
  typeof u == "object" && u !== null ? l.context = Me(u) : (u = we(t) ? Mt : ae.current, l.context = an(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (Tu(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && hl.enqueueReplaceState(l, l.state, null), br(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function pn(e, t) {
  try {
    var n = "", r = t;
    do
      n += qc(r), r = r.return;
    while (r);
    var l = n;
  } catch (u) {
    l = `
Error generating stack: ` + u.message + `
` + u.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Xl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Pu(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Cd = typeof WeakMap == "function" ? WeakMap : Map;
function Za(e, t, n) {
  n = $e(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    rl || (rl = !0, Uu = r), Pu(e, t);
  }, n;
}
function Qa(e, t, n) {
  n = $e(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Pu(e, t);
    };
  }
  var u = e.stateNode;
  return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
    Pu(e, t), typeof r != "function" && (gt === null ? gt = /* @__PURE__ */ new Set([this]) : gt.add(this));
    var o = t.stack;
    this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
  }), n;
}
function Oi(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Cd();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Od.bind(null, e, t, n), t.then(e, e));
}
function Vi(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ui(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = $e(-1, 1), t.tag = 2, yt(n, t, 1))), n.lanes |= 1), e);
}
var Ed = lt.ReactCurrentOwner, ge = !1;
function de(e, t, n, r) {
  t.child = e === null ? wa(t, null, n, r) : fn(t, e.child, n, r);
}
function Hi(e, t, n, r, l) {
  n = n.render;
  var u = t.ref;
  return un(t, l), r = So(e, t, n, r, u, l), n = Co(), e !== null && !ge ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, rt(e, t, l)) : (G && n && ao(t), t.flags |= 1, de(e, t, r, l), t.child);
}
function Wi(e, t, n, r, l) {
  if (e === null) {
    var u = n.type;
    return typeof u == "function" && !Mo(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Xa(e, t, u, r, l)) : (e = Ir(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (u = e.child, !(e.lanes & l)) {
    var o = u.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Xn, n(o, r) && e.ref === t.ref) return rt(e, t, l);
  }
  return t.flags |= 1, e = wt(u, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Xa(e, t, n, r, l) {
  if (e !== null) {
    var u = e.memoizedProps;
    if (Xn(u, r) && e.ref === t.ref) if (ge = !1, t.pendingProps = r = u, (e.lanes & l) !== 0) e.flags & 131072 && (ge = !0);
    else return t.lanes = e.lanes, rt(e, t, l);
  }
  return zu(e, t, n, r, l);
}
function Ka(e, t, n) {
  var r = t.pendingProps, l = r.children, u = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, V(en, Ce), Ce |= n;
  else {
    if (!(n & 1073741824)) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, V(en, Ce), Ce |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = u !== null ? u.baseLanes : n, V(en, Ce), Ce |= r;
  }
  else u !== null ? (r = u.baseLanes | n, t.memoizedState = null) : r = n, V(en, Ce), Ce |= r;
  return de(e, t, l, n), t.child;
}
function Ya(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function zu(e, t, n, r, l) {
  var u = we(n) ? Mt : ae.current;
  return u = an(t, u), un(t, l), n = So(e, t, n, r, u, l), r = Co(), e !== null && !ge ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, rt(e, t, l)) : (G && r && ao(t), t.flags |= 1, de(e, t, n, l), t.child);
}
function Gi(e, t, n, r, l) {
  if (we(n)) {
    var u = !0;
    Kr(t);
  } else u = !1;
  if (un(t, l), t.stateNode === null) Mr(e, t), Ba(t, n, r), Lu(t, n, r, l), r = !0;
  else if (e === null) {
    var o = t.stateNode, i = t.memoizedProps;
    o.props = i;
    var s = o.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = Me(c) : (c = we(n) ? Mt : ae.current, c = an(t, c));
    var h = n.getDerivedStateFromProps, m = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function";
    m || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (i !== r || s !== c) && Ii(t, o, r, c), st = !1;
    var p = t.memoizedState;
    o.state = p, br(t, r, o, l), s = t.memoizedState, i !== r || p !== s || Ae.current || st ? (typeof h == "function" && (Tu(t, n, h, r), s = t.memoizedState), (i = st || Ri(t, n, i, r, p, s, c)) ? (m || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), o.props = r, o.state = s, o.context = c, r = i) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    o = t.stateNode, Sa(e, t), i = t.memoizedProps, c = t.type === t.elementType ? i : Ve(t.type, i), o.props = c, m = t.pendingProps, p = o.context, s = n.contextType, typeof s == "object" && s !== null ? s = Me(s) : (s = we(n) ? Mt : ae.current, s = an(t, s));
    var g = n.getDerivedStateFromProps;
    (h = typeof g == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (i !== m || p !== s) && Ii(t, o, r, s), st = !1, p = t.memoizedState, o.state = p, br(t, r, o, l);
    var A = t.memoizedState;
    i !== m || p !== A || Ae.current || st ? (typeof g == "function" && (Tu(t, n, g, r), A = t.memoizedState), (c = st || Ri(t, n, c, r, p, A, s) || !1) ? (h || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, A, s), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, A, s)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = A), o.props = r, o.state = A, o.context = s, r = c) : (typeof o.componentDidUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return ju(e, t, n, r, u, l);
}
function ju(e, t, n, r, l, u) {
  Ya(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return l && Ti(t, n, !1), rt(e, t, u);
  r = t.stateNode, Ed.current = t;
  var i = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && o ? (t.child = fn(t, e.child, null, u), t.child = fn(t, null, i, u)) : de(e, t, i, u), t.memoizedState = r.state, l && Ti(t, n, !0), t.child;
}
function qa(e) {
  var t = e.stateNode;
  t.pendingContext ? Ni(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ni(e, t.context, !1), go(e, t.containerInfo);
}
function Bi(e, t, n, r, l) {
  return cn(), fo(l), t.flags |= 256, de(e, t, n, r), t.child;
}
var Fu = { dehydrated: null, treeContext: null, retryLane: 0 };
function Mu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ja(e, t, n) {
  var r = t.pendingProps, l = Z.current, u = !1, o = (t.flags & 128) !== 0, i;
  if ((i = o) || (i = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), i ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), V(Z, l & 1), e === null)
    return xu(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, u ? (r = t.mode, u = t.child, o = { mode: "hidden", children: o }, !(r & 1) && u !== null ? (u.childLanes = 0, u.pendingProps = o) : u = gl(o, r, 0, null), e = Ft(e, r, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Mu(n), t.memoizedState = Fu, e) : No(t, o));
  if (l = e.memoizedState, l !== null && (i = l.dehydrated, i !== null)) return xd(e, t, o, r, i, l, n);
  if (u) {
    u = r.fallback, o = t.mode, l = e.child, i = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(o & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = wt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), i !== null ? u = wt(i, u) : (u = Ft(u, o, n, null), u.flags |= 2), u.return = t, r.return = t, r.sibling = u, t.child = r, r = u, u = t.child, o = e.child.memoizedState, o = o === null ? Mu(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, u.memoizedState = o, u.childLanes = e.childLanes & ~n, t.memoizedState = Fu, r;
  }
  return u = e.child, e = u.sibling, r = wt(u, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function No(e, t) {
  return t = gl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function wr(e, t, n, r) {
  return r !== null && fo(r), fn(t, e.child, null, n), e = No(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function xd(e, t, n, r, l, u, o) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Xl(Error(y(422))), wr(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = r.fallback, l = t.mode, r = gl({ mode: "visible", children: r.children }, l, 0, null), u = Ft(u, l, o, null), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, t.mode & 1 && fn(t, e.child, null, o), t.child.memoizedState = Mu(o), t.memoizedState = Fu, u);
  if (!(t.mode & 1)) return wr(e, t, o, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var i = r.dgst;
    return r = i, u = Error(y(419)), r = Xl(u, r, void 0), wr(e, t, o, r);
  }
  if (i = (o & e.childLanes) !== 0, ge || i) {
    if (r = ne, r !== null) {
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
      l = l & (r.suspendedLanes | o) ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, nt(e, l), Ge(r, e, l, -1));
    }
    return Fo(), r = Xl(Error(y(421))), wr(e, t, o, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Vd.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Ee = vt(l.nextSibling), xe = t, G = !0, He = null, e !== null && (Pe[ze++] = _e, Pe[ze++] = be, Pe[ze++] = Dt, _e = e.id, be = e.overflow, Dt = t), t = No(t, r.children), t.flags |= 4096, t);
}
function Zi(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Nu(e.return, t, n);
}
function Kl(e, t, n, r, l) {
  var u = e.memoizedState;
  u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = r, u.tail = n, u.tailMode = l);
}
function _a(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, u = r.tail;
  if (de(e, t, r.children, n), r = Z.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Zi(e, n, t);
      else if (e.tag === 19) Zi(e, n, t);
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
  if (V(Z, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && $r(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Kl(t, !1, l, n, u);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && $r(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Kl(t, !0, n, null, u);
      break;
    case "together":
      Kl(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Mr(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function rt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), It |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(y(153));
  if (t.child !== null) {
    for (e = t.child, n = wt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = wt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Nd(e, t, n) {
  switch (t.tag) {
    case 3:
      qa(t), cn();
      break;
    case 5:
      Ca(t);
      break;
    case 1:
      we(t.type) && Kr(t);
      break;
    case 4:
      go(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      V(Jr, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (V(Z, Z.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Ja(e, t, n) : (V(Z, Z.current & 1), e = rt(e, t, n), e !== null ? e.sibling : null);
      V(Z, Z.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return _a(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), V(Z, Z.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Ka(e, t, n);
  }
  return rt(e, t, n);
}
var ba, Du, $a, ec;
ba = function(e, t) {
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
Du = function() {
};
$a = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, zt(Ye.current);
    var u = null;
    switch (n) {
      case "input":
        l = nu(e, l), r = nu(e, r), u = [];
        break;
      case "select":
        l = X({}, l, { value: void 0 }), r = X({}, r, { value: void 0 }), u = [];
        break;
      case "textarea":
        l = uu(e, l), r = uu(e, r), u = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Qr);
    }
    iu(n, r);
    var o;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var i = l[c];
      for (o in i) i.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Un.hasOwnProperty(c) ? u || (u = []) : (u = u || []).push(c, null));
    for (c in r) {
      var s = r[c];
      if (i = l != null ? l[c] : void 0, r.hasOwnProperty(c) && s !== i && (s != null || i != null)) if (c === "style") if (i) {
        for (o in i) !i.hasOwnProperty(o) || s && s.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
        for (o in s) s.hasOwnProperty(o) && i[o] !== s[o] && (n || (n = {}), n[o] = s[o]);
      } else n || (u || (u = []), u.push(
        c,
        n
      )), n = s;
      else c === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, i = i ? i.__html : void 0, s != null && i !== s && (u = u || []).push(c, s)) : c === "children" ? typeof s != "string" && typeof s != "number" || (u = u || []).push(c, "" + s) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Un.hasOwnProperty(c) ? (s != null && c === "onScroll" && U("scroll", e), u || i === s || (u = [])) : (u = u || []).push(c, s));
    }
    n && (u = u || []).push("style", n);
    var c = u;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
ec = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function En(e, t) {
  if (!G) switch (e.tailMode) {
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
function ie(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Td(e, t, n) {
  var r = t.pendingProps;
  switch (co(t), t.tag) {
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
      return ie(t), null;
    case 1:
      return we(t.type) && Xr(), ie(t), null;
    case 3:
      return r = t.stateNode, dn(), H(Ae), H(ae), wo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (gr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, He !== null && (Gu(He), He = null))), Du(e, t), ie(t), null;
    case 5:
      Ao(t);
      var l = zt(_n.current);
      if (n = t.type, e !== null && t.stateNode != null) $a(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(y(166));
          return ie(t), null;
        }
        if (e = zt(Ye.current), gr(t)) {
          r = t.stateNode, n = t.type;
          var u = t.memoizedProps;
          switch (r[Xe] = t, r[qn] = u, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              U("cancel", r), U("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              U("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Pn.length; l++) U(Pn[l], r);
              break;
            case "source":
              U("error", r);
              break;
            case "img":
            case "image":
            case "link":
              U(
                "error",
                r
              ), U("load", r);
              break;
            case "details":
              U("toggle", r);
              break;
            case "input":
              $o(r, u), U("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!u.multiple }, U("invalid", r);
              break;
            case "textarea":
              ti(r, u), U("invalid", r);
          }
          iu(n, u), l = null;
          for (var o in u) if (u.hasOwnProperty(o)) {
            var i = u[o];
            o === "children" ? typeof i == "string" ? r.textContent !== i && (u.suppressHydrationWarning !== !0 && yr(r.textContent, i, e), l = ["children", i]) : typeof i == "number" && r.textContent !== "" + i && (u.suppressHydrationWarning !== !0 && yr(
              r.textContent,
              i,
              e
            ), l = ["children", "" + i]) : Un.hasOwnProperty(o) && i != null && o === "onScroll" && U("scroll", r);
          }
          switch (n) {
            case "input":
              ar(r), ei(r, u, !0);
              break;
            case "textarea":
              ar(r), ni(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof u.onClick == "function" && (r.onclick = Qr);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ls(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Xe] = t, e[qn] = r, ba(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (o = su(n, r), n) {
              case "dialog":
                U("cancel", e), U("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                U("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Pn.length; l++) U(Pn[l], e);
                l = r;
                break;
              case "source":
                U("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                U(
                  "error",
                  e
                ), U("load", e), l = r;
                break;
              case "details":
                U("toggle", e), l = r;
                break;
              case "input":
                $o(e, r), l = nu(e, r), U("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = X({}, r, { value: void 0 }), U("invalid", e);
                break;
              case "textarea":
                ti(e, r), l = uu(e, r), U("invalid", e);
                break;
              default:
                l = r;
            }
            iu(n, l), i = l;
            for (u in i) if (i.hasOwnProperty(u)) {
              var s = i[u];
              u === "style" ? js(e, s) : u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Ps(e, s)) : u === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Hn(e, s) : typeof s == "number" && Hn(e, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Un.hasOwnProperty(u) ? s != null && u === "onScroll" && U("scroll", e) : s != null && qu(e, u, s, o));
            }
            switch (n) {
              case "input":
                ar(e), ei(e, r, !1);
                break;
              case "textarea":
                ar(e), ni(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + kt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, u = r.value, u != null ? tn(e, !!r.multiple, u, !1) : r.defaultValue != null && tn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Qr);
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
      return ie(t), null;
    case 6:
      if (e && t.stateNode != null) ec(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(y(166));
        if (n = zt(_n.current), zt(Ye.current), gr(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Xe] = t, (u = r.nodeValue !== n) && (e = xe, e !== null)) switch (e.tag) {
            case 3:
              yr(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && yr(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          u && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Xe] = t, t.stateNode = r;
      }
      return ie(t), null;
    case 13:
      if (H(Z), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (G && Ee !== null && t.mode & 1 && !(t.flags & 128)) ga(), cn(), t.flags |= 98560, u = !1;
        else if (u = gr(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!u) throw Error(y(318));
            if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(y(317));
            u[Xe] = t;
          } else cn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ie(t), u = !1;
        } else He !== null && (Gu(He), He = null), u = !0;
        if (!u) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Z.current & 1 ? ee === 0 && (ee = 3) : Fo())), t.updateQueue !== null && (t.flags |= 4), ie(t), null);
    case 4:
      return dn(), Du(e, t), e === null && Kn(t.stateNode.containerInfo), ie(t), null;
    case 10:
      return ho(t.type._context), ie(t), null;
    case 17:
      return we(t.type) && Xr(), ie(t), null;
    case 19:
      if (H(Z), u = t.memoizedState, u === null) return ie(t), null;
      if (r = (t.flags & 128) !== 0, o = u.rendering, o === null) if (r) En(u, !1);
      else {
        if (ee !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (o = $r(e), o !== null) {
            for (t.flags |= 128, En(u, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) u = n, e = r, u.flags &= 14680066, o = u.alternate, o === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = o.childLanes, u.lanes = o.lanes, u.child = o.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = o.memoizedProps, u.memoizedState = o.memoizedState, u.updateQueue = o.updateQueue, u.type = o.type, e = o.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return V(Z, Z.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        u.tail !== null && q() > mn && (t.flags |= 128, r = !0, En(u, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = $r(o), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), En(u, !0), u.tail === null && u.tailMode === "hidden" && !o.alternate && !G) return ie(t), null;
        } else 2 * q() - u.renderingStartTime > mn && n !== 1073741824 && (t.flags |= 128, r = !0, En(u, !1), t.lanes = 4194304);
        u.isBackwards ? (o.sibling = t.child, t.child = o) : (n = u.last, n !== null ? n.sibling = o : t.child = o, u.last = o);
      }
      return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = q(), t.sibling = null, n = Z.current, V(Z, r ? n & 1 | 2 : n & 1), t) : (ie(t), null);
    case 22:
    case 23:
      return jo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ce & 1073741824 && (ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ie(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(y(156, t.tag));
}
function Ld(e, t) {
  switch (co(t), t.tag) {
    case 1:
      return we(t.type) && Xr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return dn(), H(Ae), H(ae), wo(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ao(t), null;
    case 13:
      if (H(Z), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(y(340));
        cn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return H(Z), null;
    case 4:
      return dn(), null;
    case 10:
      return ho(t.type._context), null;
    case 22:
    case 23:
      return jo(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var kr = !1, se = !1, Pd = typeof WeakSet == "function" ? WeakSet : Set, N = null;
function $t(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    Y(e, t, r);
  }
  else n.current = null;
}
function Ru(e, t, n) {
  try {
    n();
  } catch (r) {
    Y(e, t, r);
  }
}
var Qi = !1;
function zd(e, t) {
  if (gu = Gr, e = ua(), so(e)) {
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
        var o = 0, i = -1, s = -1, c = 0, h = 0, m = e, p = null;
        t: for (; ; ) {
          for (var g; m !== n || l !== 0 && m.nodeType !== 3 || (i = o + l), m !== u || r !== 0 && m.nodeType !== 3 || (s = o + r), m.nodeType === 3 && (o += m.nodeValue.length), (g = m.firstChild) !== null; )
            p = m, m = g;
          for (; ; ) {
            if (m === e) break t;
            if (p === n && ++c === l && (i = o), p === u && ++h === r && (s = o), (g = m.nextSibling) !== null) break;
            m = p, p = m.parentNode;
          }
          m = g;
        }
        n = i === -1 || s === -1 ? null : { start: i, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Au = { focusedElem: e, selectionRange: n }, Gr = !1, N = t; N !== null; ) if (t = N, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, N = e;
  else for (; N !== null; ) {
    t = N;
    try {
      var A = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (A !== null) {
            var w = A.memoizedProps, z = A.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? w : Ve(t.type, w), z);
            f.__reactInternalSnapshotBeforeUpdate = a;
          }
          break;
        case 3:
          var d = t.stateNode.containerInfo;
          d.nodeType === 1 ? d.textContent = "" : d.nodeType === 9 && d.documentElement && d.removeChild(d.documentElement);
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
      Y(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, N = e;
      break;
    }
    N = t.return;
  }
  return A = Qi, Qi = !1, A;
}
function In(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var u = l.destroy;
        l.destroy = void 0, u !== void 0 && Ru(t, n, u);
      }
      l = l.next;
    } while (l !== r);
  }
}
function vl(e, t) {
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
function Iu(e) {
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
function tc(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, tc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Xe], delete t[qn], delete t[Su], delete t[dd], delete t[pd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function nc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Xi(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || nc(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ou(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Qr));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ou(e, t, n), e = e.sibling; e !== null; ) Ou(e, t, n), e = e.sibling;
}
function Vu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Vu(e, t, n), e = e.sibling; e !== null; ) Vu(e, t, n), e = e.sibling;
}
var re = null, Ue = !1;
function ot(e, t, n) {
  for (n = n.child; n !== null; ) rc(e, t, n), n = n.sibling;
}
function rc(e, t, n) {
  if (Ke && typeof Ke.onCommitFiberUnmount == "function") try {
    Ke.onCommitFiberUnmount(sl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      se || $t(n, t);
    case 6:
      var r = re, l = Ue;
      re = null, ot(e, t, n), re = r, Ue = l, re !== null && (Ue ? (e = re, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : re.removeChild(n.stateNode));
      break;
    case 18:
      re !== null && (Ue ? (e = re, n = n.stateNode, e.nodeType === 8 ? Hl(e.parentNode, n) : e.nodeType === 1 && Hl(e, n), Zn(e)) : Hl(re, n.stateNode));
      break;
    case 4:
      r = re, l = Ue, re = n.stateNode.containerInfo, Ue = !0, ot(e, t, n), re = r, Ue = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!se && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var u = l, o = u.destroy;
          u = u.tag, o !== void 0 && (u & 2 || u & 4) && Ru(n, t, o), l = l.next;
        } while (l !== r);
      }
      ot(e, t, n);
      break;
    case 1:
      if (!se && ($t(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (i) {
        Y(n, t, i);
      }
      ot(e, t, n);
      break;
    case 21:
      ot(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (se = (r = se) || n.memoizedState !== null, ot(e, t, n), se = r) : ot(e, t, n);
      break;
    default:
      ot(e, t, n);
  }
}
function Ki(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Pd()), t.forEach(function(r) {
      var l = Ud.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function Oe(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var u = e, o = t, i = o;
      e: for (; i !== null; ) {
        switch (i.tag) {
          case 5:
            re = i.stateNode, Ue = !1;
            break e;
          case 3:
            re = i.stateNode.containerInfo, Ue = !0;
            break e;
          case 4:
            re = i.stateNode.containerInfo, Ue = !0;
            break e;
        }
        i = i.return;
      }
      if (re === null) throw Error(y(160));
      rc(u, o, l), re = null, Ue = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (c) {
      Y(l, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) lc(t, e), t = t.sibling;
}
function lc(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Oe(t, e), Ze(e), r & 4) {
        try {
          In(3, e, e.return), vl(3, e);
        } catch (w) {
          Y(e, e.return, w);
        }
        try {
          In(5, e, e.return);
        } catch (w) {
          Y(e, e.return, w);
        }
      }
      break;
    case 1:
      Oe(t, e), Ze(e), r & 512 && n !== null && $t(n, n.return);
      break;
    case 5:
      if (Oe(t, e), Ze(e), r & 512 && n !== null && $t(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          Hn(l, "");
        } catch (w) {
          Y(e, e.return, w);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var u = e.memoizedProps, o = n !== null ? n.memoizedProps : u, i = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          i === "input" && u.type === "radio" && u.name != null && Ns(l, u), su(i, o);
          var c = su(i, u);
          for (o = 0; o < s.length; o += 2) {
            var h = s[o], m = s[o + 1];
            h === "style" ? js(l, m) : h === "dangerouslySetInnerHTML" ? Ps(l, m) : h === "children" ? Hn(l, m) : qu(l, h, m, c);
          }
          switch (i) {
            case "input":
              ru(l, u);
              break;
            case "textarea":
              Ts(l, u);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!u.multiple;
              var g = u.value;
              g != null ? tn(l, !!u.multiple, g, !1) : p !== !!u.multiple && (u.defaultValue != null ? tn(
                l,
                !!u.multiple,
                u.defaultValue,
                !0
              ) : tn(l, !!u.multiple, u.multiple ? [] : "", !1));
          }
          l[qn] = u;
        } catch (w) {
          Y(e, e.return, w);
        }
      }
      break;
    case 6:
      if (Oe(t, e), Ze(e), r & 4) {
        if (e.stateNode === null) throw Error(y(162));
        l = e.stateNode, u = e.memoizedProps;
        try {
          l.nodeValue = u;
        } catch (w) {
          Y(e, e.return, w);
        }
      }
      break;
    case 3:
      if (Oe(t, e), Ze(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Zn(t.containerInfo);
      } catch (w) {
        Y(e, e.return, w);
      }
      break;
    case 4:
      Oe(t, e), Ze(e);
      break;
    case 13:
      Oe(t, e), Ze(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (Po = q())), r & 4 && Ki(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (se = (c = se) || h, Oe(t, e), se = c) : Oe(t, e), Ze(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !h && e.mode & 1) for (N = e, h = e.child; h !== null; ) {
          for (m = N = h; N !== null; ) {
            switch (p = N, g = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                In(4, p, p.return);
                break;
              case 1:
                $t(p, p.return);
                var A = p.stateNode;
                if (typeof A.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, A.props = t.memoizedProps, A.state = t.memoizedState, A.componentWillUnmount();
                  } catch (w) {
                    Y(r, n, w);
                  }
                }
                break;
              case 5:
                $t(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  qi(m);
                  continue;
                }
            }
            g !== null ? (g.return = p, N = g) : qi(m);
          }
          h = h.sibling;
        }
        e: for (h = null, m = e; ; ) {
          if (m.tag === 5) {
            if (h === null) {
              h = m;
              try {
                l = m.stateNode, c ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (i = m.stateNode, s = m.memoizedProps.style, o = s != null && s.hasOwnProperty("display") ? s.display : null, i.style.display = zs("display", o));
              } catch (w) {
                Y(e, e.return, w);
              }
            }
          } else if (m.tag === 6) {
            if (h === null) try {
              m.stateNode.nodeValue = c ? "" : m.memoizedProps;
            } catch (w) {
              Y(e, e.return, w);
            }
          } else if ((m.tag !== 22 && m.tag !== 23 || m.memoizedState === null || m === e) && m.child !== null) {
            m.child.return = m, m = m.child;
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null; ) {
            if (m.return === null || m.return === e) break e;
            h === m && (h = null), m = m.return;
          }
          h === m && (h = null), m.sibling.return = m.return, m = m.sibling;
        }
      }
      break;
    case 19:
      Oe(t, e), Ze(e), r & 4 && Ki(e);
      break;
    case 21:
      break;
    default:
      Oe(
        t,
        e
      ), Ze(e);
  }
}
function Ze(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (nc(n)) {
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
          r.flags & 32 && (Hn(l, ""), r.flags &= -33);
          var u = Xi(e);
          Vu(e, u, l);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo, i = Xi(e);
          Ou(e, i, o);
          break;
        default:
          throw Error(y(161));
      }
    } catch (s) {
      Y(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function jd(e, t, n) {
  N = e, uc(e);
}
function uc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; N !== null; ) {
    var l = N, u = l.child;
    if (l.tag === 22 && r) {
      var o = l.memoizedState !== null || kr;
      if (!o) {
        var i = l.alternate, s = i !== null && i.memoizedState !== null || se;
        i = kr;
        var c = se;
        if (kr = o, (se = s) && !c) for (N = l; N !== null; ) o = N, s = o.child, o.tag === 22 && o.memoizedState !== null ? Ji(l) : s !== null ? (s.return = o, N = s) : Ji(l);
        for (; u !== null; ) N = u, uc(u), u = u.sibling;
        N = l, kr = i, se = c;
      }
      Yi(e);
    } else l.subtreeFlags & 8772 && u !== null ? (u.return = l, N = u) : Yi(e);
  }
}
function Yi(e) {
  for (; N !== null; ) {
    var t = N;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            se || vl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !se) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : Ve(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var u = t.updateQueue;
            u !== null && Fi(t, u, r);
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
              Fi(t, o, n);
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
              var c = t.alternate;
              if (c !== null) {
                var h = c.memoizedState;
                if (h !== null) {
                  var m = h.dehydrated;
                  m !== null && Zn(m);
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
        se || t.flags & 512 && Iu(t);
      } catch (p) {
        Y(t, t.return, p);
      }
    }
    if (t === e) {
      N = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, N = n;
      break;
    }
    N = t.return;
  }
}
function qi(e) {
  for (; N !== null; ) {
    var t = N;
    if (t === e) {
      N = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, N = n;
      break;
    }
    N = t.return;
  }
}
function Ji(e) {
  for (; N !== null; ) {
    var t = N;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            vl(4, t);
          } catch (s) {
            Y(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              Y(t, l, s);
            }
          }
          var u = t.return;
          try {
            Iu(t);
          } catch (s) {
            Y(t, u, s);
          }
          break;
        case 5:
          var o = t.return;
          try {
            Iu(t);
          } catch (s) {
            Y(t, o, s);
          }
      }
    } catch (s) {
      Y(t, t.return, s);
    }
    if (t === e) {
      N = null;
      break;
    }
    var i = t.sibling;
    if (i !== null) {
      i.return = t.return, N = i;
      break;
    }
    N = t.return;
  }
}
var Fd = Math.ceil, nl = lt.ReactCurrentDispatcher, To = lt.ReactCurrentOwner, Fe = lt.ReactCurrentBatchConfig, M = 0, ne = null, _ = null, le = 0, Ce = 0, en = Et(0), ee = 0, tr = null, It = 0, yl = 0, Lo = 0, On = null, ye = null, Po = 0, mn = 1 / 0, qe = null, rl = !1, Uu = null, gt = null, Sr = !1, dt = null, ll = 0, Vn = 0, Hu = null, Dr = -1, Rr = 0;
function pe() {
  return M & 6 ? q() : Dr !== -1 ? Dr : Dr = q();
}
function At(e) {
  return e.mode & 1 ? M & 2 && le !== 0 ? le & -le : hd.transition !== null ? (Rr === 0 && (Rr = Bs()), Rr) : (e = I, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Js(e.type)), e) : 1;
}
function Ge(e, t, n, r) {
  if (50 < Vn) throw Vn = 0, Hu = null, Error(y(185));
  rr(e, n, r), (!(M & 2) || e !== ne) && (e === ne && (!(M & 2) && (yl |= n), ee === 4 && ct(e, le)), ke(e, r), n === 1 && M === 0 && !(t.mode & 1) && (mn = q() + 500, pl && xt()));
}
function ke(e, t) {
  var n = e.callbackNode;
  hf(e, t);
  var r = Wr(e, e === ne ? le : 0);
  if (r === 0) n !== null && ui(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && ui(n), t === 1) e.tag === 0 ? md(_i.bind(null, e)) : ha(_i.bind(null, e)), cd(function() {
      !(M & 6) && xt();
    }), n = null;
    else {
      switch (Zs(r)) {
        case 1:
          n = eo;
          break;
        case 4:
          n = Ws;
          break;
        case 16:
          n = Hr;
          break;
        case 536870912:
          n = Gs;
          break;
        default:
          n = Hr;
      }
      n = pc(n, oc.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function oc(e, t) {
  if (Dr = -1, Rr = 0, M & 6) throw Error(y(327));
  var n = e.callbackNode;
  if (on() && e.callbackNode !== n) return null;
  var r = Wr(e, e === ne ? le : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = ul(e, r);
  else {
    t = r;
    var l = M;
    M |= 2;
    var u = sc();
    (ne !== e || le !== t) && (qe = null, mn = q() + 500, jt(e, t));
    do
      try {
        Rd();
        break;
      } catch (i) {
        ic(e, i);
      }
    while (!0);
    mo(), nl.current = u, M = l, _ !== null ? t = 0 : (ne = null, le = 0, t = ee);
  }
  if (t !== 0) {
    if (t === 2 && (l = pu(e), l !== 0 && (r = l, t = Wu(e, l))), t === 1) throw n = tr, jt(e, 0), ct(e, r), ke(e, q()), n;
    if (t === 6) ct(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Md(l) && (t = ul(e, r), t === 2 && (u = pu(e), u !== 0 && (r = u, t = Wu(e, u))), t === 1)) throw n = tr, jt(e, 0), ct(e, r), ke(e, q()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(y(345));
        case 2:
          Tt(e, ye, qe);
          break;
        case 3:
          if (ct(e, r), (r & 130023424) === r && (t = Po + 500 - q(), 10 < t)) {
            if (Wr(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              pe(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = ku(Tt.bind(null, e, ye, qe), t);
            break;
          }
          Tt(e, ye, qe);
          break;
        case 4:
          if (ct(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var o = 31 - We(r);
            u = 1 << o, o = t[o], o > l && (l = o), r &= ~u;
          }
          if (r = l, r = q() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Fd(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = ku(Tt.bind(null, e, ye, qe), r);
            break;
          }
          Tt(e, ye, qe);
          break;
        case 5:
          Tt(e, ye, qe);
          break;
        default:
          throw Error(y(329));
      }
    }
  }
  return ke(e, q()), e.callbackNode === n ? oc.bind(null, e) : null;
}
function Wu(e, t) {
  var n = On;
  return e.current.memoizedState.isDehydrated && (jt(e, t).flags |= 256), e = ul(e, t), e !== 2 && (t = ye, ye = n, t !== null && Gu(t)), e;
}
function Gu(e) {
  ye === null ? ye = e : ye.push.apply(ye, e);
}
function Md(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], u = l.getSnapshot;
        l = l.value;
        try {
          if (!Be(u(), l)) return !1;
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
function ct(e, t) {
  for (t &= ~Lo, t &= ~yl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - We(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function _i(e) {
  if (M & 6) throw Error(y(327));
  on();
  var t = Wr(e, 0);
  if (!(t & 1)) return ke(e, q()), null;
  var n = ul(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = pu(e);
    r !== 0 && (t = r, n = Wu(e, r));
  }
  if (n === 1) throw n = tr, jt(e, 0), ct(e, t), ke(e, q()), n;
  if (n === 6) throw Error(y(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Tt(e, ye, qe), ke(e, q()), null;
}
function zo(e, t) {
  var n = M;
  M |= 1;
  try {
    return e(t);
  } finally {
    M = n, M === 0 && (mn = q() + 500, pl && xt());
  }
}
function Ot(e) {
  dt !== null && dt.tag === 0 && !(M & 6) && on();
  var t = M;
  M |= 1;
  var n = Fe.transition, r = I;
  try {
    if (Fe.transition = null, I = 1, e) return e();
  } finally {
    I = r, Fe.transition = n, M = t, !(M & 6) && xt();
  }
}
function jo() {
  Ce = en.current, H(en);
}
function jt(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, ad(n)), _ !== null) for (n = _.return; n !== null; ) {
    var r = n;
    switch (co(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Xr();
        break;
      case 3:
        dn(), H(Ae), H(ae), wo();
        break;
      case 5:
        Ao(r);
        break;
      case 4:
        dn();
        break;
      case 13:
        H(Z);
        break;
      case 19:
        H(Z);
        break;
      case 10:
        ho(r.type._context);
        break;
      case 22:
      case 23:
        jo();
    }
    n = n.return;
  }
  if (ne = e, _ = e = wt(e.current, null), le = Ce = t, ee = 0, tr = null, Lo = yl = It = 0, ye = On = null, Pt !== null) {
    for (t = 0; t < Pt.length; t++) if (n = Pt[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, u = n.pending;
      if (u !== null) {
        var o = u.next;
        u.next = l, r.next = o;
      }
      n.pending = r;
    }
    Pt = null;
  }
  return e;
}
function ic(e, t) {
  do {
    var n = _;
    try {
      if (mo(), jr.current = tl, el) {
        for (var r = Q.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        el = !1;
      }
      if (Rt = 0, te = $ = Q = null, Rn = !1, bn = 0, To.current = null, n === null || n.return === null) {
        ee = 1, tr = t, _ = null;
        break;
      }
      e: {
        var u = e, o = n.return, i = n, s = t;
        if (t = le, i.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var c = s, h = i, m = h.tag;
          if (!(h.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var p = h.alternate;
            p ? (h.updateQueue = p.updateQueue, h.memoizedState = p.memoizedState, h.lanes = p.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var g = Vi(o);
          if (g !== null) {
            g.flags &= -257, Ui(g, o, i, u, t), g.mode & 1 && Oi(u, c, t), t = g, s = c;
            var A = t.updateQueue;
            if (A === null) {
              var w = /* @__PURE__ */ new Set();
              w.add(s), t.updateQueue = w;
            } else A.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Oi(u, c, t), Fo();
              break e;
            }
            s = Error(y(426));
          }
        } else if (G && i.mode & 1) {
          var z = Vi(o);
          if (z !== null) {
            !(z.flags & 65536) && (z.flags |= 256), Ui(z, o, i, u, t), fo(pn(s, i));
            break e;
          }
        }
        u = s = pn(s, i), ee !== 4 && (ee = 2), On === null ? On = [u] : On.push(u), u = o;
        do {
          switch (u.tag) {
            case 3:
              u.flags |= 65536, t &= -t, u.lanes |= t;
              var f = Za(u, s, t);
              ji(u, f);
              break e;
            case 1:
              i = s;
              var a = u.type, d = u.stateNode;
              if (!(u.flags & 128) && (typeof a.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (gt === null || !gt.has(d)))) {
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var v = Qa(u, i, t);
                ji(u, v);
                break e;
              }
          }
          u = u.return;
        } while (u !== null);
      }
      cc(n);
    } catch (C) {
      t = C, _ === n && n !== null && (_ = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function sc() {
  var e = nl.current;
  return nl.current = tl, e === null ? tl : e;
}
function Fo() {
  (ee === 0 || ee === 3 || ee === 2) && (ee = 4), ne === null || !(It & 268435455) && !(yl & 268435455) || ct(ne, le);
}
function ul(e, t) {
  var n = M;
  M |= 2;
  var r = sc();
  (ne !== e || le !== t) && (qe = null, jt(e, t));
  do
    try {
      Dd();
      break;
    } catch (l) {
      ic(e, l);
    }
  while (!0);
  if (mo(), M = n, nl.current = r, _ !== null) throw Error(y(261));
  return ne = null, le = 0, ee;
}
function Dd() {
  for (; _ !== null; ) ac(_);
}
function Rd() {
  for (; _ !== null && !uf(); ) ac(_);
}
function ac(e) {
  var t = dc(e.alternate, e, Ce);
  e.memoizedProps = e.pendingProps, t === null ? cc(e) : _ = t, To.current = null;
}
function cc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Ld(n, t), n !== null) {
        n.flags &= 32767, _ = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ee = 6, _ = null;
        return;
      }
    } else if (n = Td(n, t, Ce), n !== null) {
      _ = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      _ = t;
      return;
    }
    _ = t = e;
  } while (t !== null);
  ee === 0 && (ee = 5);
}
function Tt(e, t, n) {
  var r = I, l = Fe.transition;
  try {
    Fe.transition = null, I = 1, Id(e, t, n, r);
  } finally {
    Fe.transition = l, I = r;
  }
  return null;
}
function Id(e, t, n, r) {
  do
    on();
  while (dt !== null);
  if (M & 6) throw Error(y(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(y(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var u = n.lanes | n.childLanes;
  if (vf(e, u), e === ne && (_ = ne = null, le = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Sr || (Sr = !0, pc(Hr, function() {
    return on(), null;
  })), u = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || u) {
    u = Fe.transition, Fe.transition = null;
    var o = I;
    I = 1;
    var i = M;
    M |= 4, To.current = null, zd(e, n), lc(n, e), nd(Au), Gr = !!gu, Au = gu = null, e.current = n, jd(n), of(), M = i, I = o, Fe.transition = u;
  } else e.current = n;
  if (Sr && (Sr = !1, dt = e, ll = l), u = e.pendingLanes, u === 0 && (gt = null), cf(n.stateNode), ke(e, q()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (rl) throw rl = !1, e = Uu, Uu = null, e;
  return ll & 1 && e.tag !== 0 && on(), u = e.pendingLanes, u & 1 ? e === Hu ? Vn++ : (Vn = 0, Hu = e) : Vn = 0, xt(), null;
}
function on() {
  if (dt !== null) {
    var e = Zs(ll), t = Fe.transition, n = I;
    try {
      if (Fe.transition = null, I = 16 > e ? 16 : e, dt === null) var r = !1;
      else {
        if (e = dt, dt = null, ll = 0, M & 6) throw Error(y(331));
        var l = M;
        for (M |= 4, N = e.current; N !== null; ) {
          var u = N, o = u.child;
          if (N.flags & 16) {
            var i = u.deletions;
            if (i !== null) {
              for (var s = 0; s < i.length; s++) {
                var c = i[s];
                for (N = c; N !== null; ) {
                  var h = N;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      In(8, h, u);
                  }
                  var m = h.child;
                  if (m !== null) m.return = h, N = m;
                  else for (; N !== null; ) {
                    h = N;
                    var p = h.sibling, g = h.return;
                    if (tc(h), h === c) {
                      N = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = g, N = p;
                      break;
                    }
                    N = g;
                  }
                }
              }
              var A = u.alternate;
              if (A !== null) {
                var w = A.child;
                if (w !== null) {
                  A.child = null;
                  do {
                    var z = w.sibling;
                    w.sibling = null, w = z;
                  } while (w !== null);
                }
              }
              N = u;
            }
          }
          if (u.subtreeFlags & 2064 && o !== null) o.return = u, N = o;
          else e: for (; N !== null; ) {
            if (u = N, u.flags & 2048) switch (u.tag) {
              case 0:
              case 11:
              case 15:
                In(9, u, u.return);
            }
            var f = u.sibling;
            if (f !== null) {
              f.return = u.return, N = f;
              break e;
            }
            N = u.return;
          }
        }
        var a = e.current;
        for (N = a; N !== null; ) {
          o = N;
          var d = o.child;
          if (o.subtreeFlags & 2064 && d !== null) d.return = o, N = d;
          else e: for (o = a; N !== null; ) {
            if (i = N, i.flags & 2048) try {
              switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  vl(9, i);
              }
            } catch (C) {
              Y(i, i.return, C);
            }
            if (i === o) {
              N = null;
              break e;
            }
            var v = i.sibling;
            if (v !== null) {
              v.return = i.return, N = v;
              break e;
            }
            N = i.return;
          }
        }
        if (M = l, xt(), Ke && typeof Ke.onPostCommitFiberRoot == "function") try {
          Ke.onPostCommitFiberRoot(sl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      I = n, Fe.transition = t;
    }
  }
  return !1;
}
function bi(e, t, n) {
  t = pn(n, t), t = Za(e, t, 1), e = yt(e, t, 1), t = pe(), e !== null && (rr(e, 1, t), ke(e, t));
}
function Y(e, t, n) {
  if (e.tag === 3) bi(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      bi(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gt === null || !gt.has(r))) {
        e = pn(n, e), e = Qa(t, e, 1), t = yt(t, e, 1), e = pe(), t !== null && (rr(t, 1, e), ke(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Od(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = pe(), e.pingedLanes |= e.suspendedLanes & n, ne === e && (le & n) === n && (ee === 4 || ee === 3 && (le & 130023424) === le && 500 > q() - Po ? jt(e, 0) : Lo |= n), ke(e, t);
}
function fc(e, t) {
  t === 0 && (e.mode & 1 ? (t = dr, dr <<= 1, !(dr & 130023424) && (dr = 4194304)) : t = 1);
  var n = pe();
  e = nt(e, t), e !== null && (rr(e, t, n), ke(e, n));
}
function Vd(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), fc(e, n);
}
function Ud(e, t) {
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
  r !== null && r.delete(t), fc(e, n);
}
var dc;
dc = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ae.current) ge = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return ge = !1, Nd(e, t, n);
    ge = !!(e.flags & 131072);
  }
  else ge = !1, G && t.flags & 1048576 && va(t, qr, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Mr(e, t), e = t.pendingProps;
      var l = an(t, ae.current);
      un(t, n), l = So(null, t, r, e, l, n);
      var u = Co();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, we(r) ? (u = !0, Kr(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, yo(t), l.updater = hl, t.stateNode = l, l._reactInternals = t, Lu(t, r, e, n), t = ju(null, t, r, !0, u, n)) : (t.tag = 0, G && u && ao(t), de(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Mr(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Wd(r), e = Ve(r, e), l) {
          case 0:
            t = zu(null, t, r, e, n);
            break e;
          case 1:
            t = Gi(null, t, r, e, n);
            break e;
          case 11:
            t = Hi(null, t, r, e, n);
            break e;
          case 14:
            t = Wi(null, t, r, Ve(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ve(r, l), zu(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ve(r, l), Gi(e, t, r, l, n);
    case 3:
      e: {
        if (qa(t), e === null) throw Error(y(387));
        r = t.pendingProps, u = t.memoizedState, l = u.element, Sa(e, t), br(t, r, null, n);
        var o = t.memoizedState;
        if (r = o.element, u.isDehydrated) if (u = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
          l = pn(Error(y(423)), t), t = Bi(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = pn(Error(y(424)), t), t = Bi(e, t, r, n, l);
          break e;
        } else for (Ee = vt(t.stateNode.containerInfo.firstChild), xe = t, G = !0, He = null, n = wa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (cn(), r === l) {
            t = rt(e, t, n);
            break e;
          }
          de(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Ca(t), e === null && xu(t), r = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, o = l.children, wu(r, l) ? o = null : u !== null && wu(r, u) && (t.flags |= 32), Ya(e, t), de(e, t, o, n), t.child;
    case 6:
      return e === null && xu(t), null;
    case 13:
      return Ja(e, t, n);
    case 4:
      return go(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = fn(t, null, r, n) : de(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ve(r, l), Hi(e, t, r, l, n);
    case 7:
      return de(e, t, t.pendingProps, n), t.child;
    case 8:
      return de(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return de(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, u = t.memoizedProps, o = l.value, V(Jr, r._currentValue), r._currentValue = o, u !== null) if (Be(u.value, o)) {
          if (u.children === l.children && !Ae.current) {
            t = rt(e, t, n);
            break e;
          }
        } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
          var i = u.dependencies;
          if (i !== null) {
            o = u.child;
            for (var s = i.firstContext; s !== null; ) {
              if (s.context === r) {
                if (u.tag === 1) {
                  s = $e(-1, n & -n), s.tag = 2;
                  var c = u.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var h = c.pending;
                    h === null ? s.next = s : (s.next = h.next, h.next = s), c.pending = s;
                  }
                }
                u.lanes |= n, s = u.alternate, s !== null && (s.lanes |= n), Nu(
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
            o.lanes |= n, i = o.alternate, i !== null && (i.lanes |= n), Nu(o, n, t), o = u.sibling;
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
        de(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, un(t, n), l = Me(l), r = r(l), t.flags |= 1, de(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Ve(r, t.pendingProps), l = Ve(r.type, l), Wi(e, t, r, l, n);
    case 15:
      return Xa(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ve(r, l), Mr(e, t), t.tag = 1, we(r) ? (e = !0, Kr(t)) : e = !1, un(t, n), Ba(t, r, l), Lu(t, r, l, n), ju(null, t, r, !0, e, n);
    case 19:
      return _a(e, t, n);
    case 22:
      return Ka(e, t, n);
  }
  throw Error(y(156, t.tag));
};
function pc(e, t) {
  return Hs(e, t);
}
function Hd(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function je(e, t, n, r) {
  return new Hd(e, t, n, r);
}
function Mo(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Wd(e) {
  if (typeof e == "function") return Mo(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === _u) return 11;
    if (e === bu) return 14;
  }
  return 2;
}
function wt(e, t) {
  var n = e.alternate;
  return n === null ? (n = je(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Ir(e, t, n, r, l, u) {
  var o = 2;
  if (r = e, typeof e == "function") Mo(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else e: switch (e) {
    case Zt:
      return Ft(n.children, l, u, t);
    case Ju:
      o = 8, l |= 8;
      break;
    case bl:
      return e = je(12, n, t, l | 2), e.elementType = bl, e.lanes = u, e;
    case $l:
      return e = je(13, n, t, l), e.elementType = $l, e.lanes = u, e;
    case eu:
      return e = je(19, n, t, l), e.elementType = eu, e.lanes = u, e;
    case Cs:
      return gl(n, l, u, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ks:
          o = 10;
          break e;
        case Ss:
          o = 9;
          break e;
        case _u:
          o = 11;
          break e;
        case bu:
          o = 14;
          break e;
        case it:
          o = 16, r = null;
          break e;
      }
      throw Error(y(130, e == null ? e : typeof e, ""));
  }
  return t = je(o, n, t, l), t.elementType = e, t.type = r, t.lanes = u, t;
}
function Ft(e, t, n, r) {
  return e = je(7, e, r, t), e.lanes = n, e;
}
function gl(e, t, n, r) {
  return e = je(22, e, r, t), e.elementType = Cs, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Yl(e, t, n) {
  return e = je(6, e, null, t), e.lanes = n, e;
}
function ql(e, t, n) {
  return t = je(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Gd(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Pl(0), this.expirationTimes = Pl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Pl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Do(e, t, n, r, l, u, o, i, s) {
  return e = new Gd(e, t, n, i, s), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = je(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, yo(u), e;
}
function Bd(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Bt, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function mc(e) {
  if (!e) return St;
  e = e._reactInternals;
  e: {
    if (Ut(e) !== e || e.tag !== 1) throw Error(y(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (we(t.type)) {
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
    if (we(n)) return ma(e, n, t);
  }
  return t;
}
function hc(e, t, n, r, l, u, o, i, s) {
  return e = Do(n, r, !0, e, l, u, o, i, s), e.context = mc(null), n = e.current, r = pe(), l = At(n), u = $e(r, l), u.callback = t ?? null, yt(n, u, l), e.current.lanes = l, rr(e, l, r), ke(e, r), e;
}
function Al(e, t, n, r) {
  var l = t.current, u = pe(), o = At(l);
  return n = mc(n), t.context === null ? t.context = n : t.pendingContext = n, t = $e(u, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = yt(l, t, o), e !== null && (Ge(e, l, o, u), zr(e, l, o)), o;
}
function ol(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function $i(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ro(e, t) {
  $i(e, t), (e = e.alternate) && $i(e, t);
}
function Zd() {
  return null;
}
var vc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Io(e) {
  this._internalRoot = e;
}
wl.prototype.render = Io.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(y(409));
  Al(e, t, null, null);
};
wl.prototype.unmount = Io.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Ot(function() {
      Al(null, e, null, null);
    }), t[tt] = null;
  }
};
function wl(e) {
  this._internalRoot = e;
}
wl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Ks();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < at.length && t !== 0 && t < at[n].priority; n++) ;
    at.splice(n, 0, e), n === 0 && qs(e);
  }
};
function Oo(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function kl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function es() {
}
function Qd(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var c = ol(o);
        u.call(c);
      };
    }
    var o = hc(t, r, e, 0, null, !1, !1, "", es);
    return e._reactRootContainer = o, e[tt] = o.current, Kn(e.nodeType === 8 ? e.parentNode : e), Ot(), o;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var i = r;
    r = function() {
      var c = ol(s);
      i.call(c);
    };
  }
  var s = Do(e, 0, !1, null, null, !1, !1, "", es);
  return e._reactRootContainer = s, e[tt] = s.current, Kn(e.nodeType === 8 ? e.parentNode : e), Ot(function() {
    Al(t, s, n, r);
  }), s;
}
function Sl(e, t, n, r, l) {
  var u = n._reactRootContainer;
  if (u) {
    var o = u;
    if (typeof l == "function") {
      var i = l;
      l = function() {
        var s = ol(o);
        i.call(s);
      };
    }
    Al(t, o, e, l);
  } else o = Qd(n, t, e, l, r);
  return ol(o);
}
Qs = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Ln(t.pendingLanes);
        n !== 0 && (to(t, n | 1), ke(t, q()), !(M & 6) && (mn = q() + 500, xt()));
      }
      break;
    case 13:
      Ot(function() {
        var r = nt(e, 1);
        if (r !== null) {
          var l = pe();
          Ge(r, e, 1, l);
        }
      }), Ro(e, 1);
  }
};
no = function(e) {
  if (e.tag === 13) {
    var t = nt(e, 134217728);
    if (t !== null) {
      var n = pe();
      Ge(t, e, 134217728, n);
    }
    Ro(e, 134217728);
  }
};
Xs = function(e) {
  if (e.tag === 13) {
    var t = At(e), n = nt(e, t);
    if (n !== null) {
      var r = pe();
      Ge(n, e, t, r);
    }
    Ro(e, t);
  }
};
Ks = function() {
  return I;
};
Ys = function(e, t) {
  var n = I;
  try {
    return I = e, t();
  } finally {
    I = n;
  }
};
cu = function(e, t, n) {
  switch (t) {
    case "input":
      if (ru(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = dl(r);
            if (!l) throw Error(y(90));
            xs(r), ru(r, l);
          }
        }
      }
      break;
    case "textarea":
      Ts(e, n);
      break;
    case "select":
      t = n.value, t != null && tn(e, !!n.multiple, t, !1);
  }
};
Ds = zo;
Rs = Ot;
var Xd = { usingClientEntryPoint: !1, Events: [ur, Yt, dl, Fs, Ms, zo] }, xn = { findFiberByHostInstance: Lt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Kd = { bundleType: xn.bundleType, version: xn.version, rendererPackageName: xn.rendererPackageName, rendererConfig: xn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: lt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Vs(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: xn.findFiberByHostInstance || Zd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Cr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Cr.isDisabled && Cr.supportsFiber) try {
    sl = Cr.inject(Kd), Ke = Cr;
  } catch {
  }
}
Te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xd;
Te.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Oo(t)) throw Error(y(200));
  return Bd(e, t, null, n);
};
Te.createRoot = function(e, t) {
  if (!Oo(e)) throw Error(y(299));
  var n = !1, r = "", l = vc;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Do(e, 1, !1, null, null, n, !1, r, l), e[tt] = t.current, Kn(e.nodeType === 8 ? e.parentNode : e), new Io(t);
};
Te.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(y(188)) : (e = Object.keys(e).join(","), Error(y(268, e)));
  return e = Vs(t), e = e === null ? null : e.stateNode, e;
};
Te.flushSync = function(e) {
  return Ot(e);
};
Te.hydrate = function(e, t, n) {
  if (!kl(t)) throw Error(y(200));
  return Sl(null, e, t, !0, n);
};
Te.hydrateRoot = function(e, t, n) {
  if (!Oo(e)) throw Error(y(405));
  var r = n != null && n.hydratedSources || null, l = !1, u = "", o = vc;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = hc(t, null, e, 1, n ?? null, l, !1, u, o), e[tt] = t.current, Kn(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new wl(t);
};
Te.render = function(e, t, n) {
  if (!kl(t)) throw Error(y(200));
  return Sl(null, e, t, !1, n);
};
Te.unmountComponentAtNode = function(e) {
  if (!kl(e)) throw Error(y(40));
  return e._reactRootContainer ? (Ot(function() {
    Sl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[tt] = null;
    });
  }), !0) : !1;
};
Te.unstable_batchedUpdates = zo;
Te.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!kl(n)) throw Error(y(200));
  if (e == null || e._reactInternals === void 0) throw Error(y(38));
  return Sl(e, t, n, !1, r);
};
Te.version = "18.3.1-next-f1338f8080-20240426";
function yc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yc);
    } catch (e) {
      console.error(e);
    }
}
yc(), ys.exports = Te;
var gc = ys.exports, Ac, ts = gc;
Ac = ts.createRoot, ts.hydrateRoot;
const Yd = "th";
function qd(e, t) {
  return e ? typeof e == "string" ? e : e[t] || e.th || e.en || "" : "";
}
const Jd = b.createContext({ lang: Yd, setLang: () => {
} });
function _d() {
  return b.useContext(Jd);
}
function bd(e) {
  const { lang: t } = _d();
  return b.useCallback((n) => qd(e[n], t), [e, t]);
}
const ns = "__se_safe_storage_probe__", $d = "[safeStorage] Browser storage is unavailable or blocked; using per-tab in-memory storage (persisted sessions and preferences become session-only).";
function wc(e, t = (n) => console.warn(n)) {
  const n = /* @__PURE__ */ new Map();
  let r, l = !1;
  const u = () => {
    if (r !== void 0) return r;
    try {
      r = e() ?? null, r && (r.setItem(ns, "1"), r.removeItem(ns));
    } catch {
      r = null;
    }
    return r === null && !l && (l = !0, t($d)), r;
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
const Er = wc(() => window.localStorage), rs = wc(() => window.sessionStorage);
function ep(e, t, n, r = !1, l = 50) {
  const u = matchMedia("(prefers-reduced-motion: reduce)"), o = new AbortController(), { signal: i } = o;
  let s, c = 0, h = 0, m = 0, p = 0, g = 0, A = 0, w = !1, z = !1, f = 0;
  const a = () => Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
  let d = a();
  const v = () => document.hidden || e.getAttribute("aria-expanded") === "true";
  function C(j) {
    if (c = 0, i.aborted || !s || z || v() || !e.offsetWidth) return;
    const B = j > f;
    if (j - h >= l || B || u.matches) {
      const J = r && !u.matches && e.hasAttribute("data-speaking"), Se = e.hasAttribute("data-thinking"), Re = !r && !u.matches && !B;
      s.draw(j, {
        calm: u.matches,
        wave: g,
        sleep: (B || j < A) && !u.matches,
        floating: !0,
        x: Re ? p / 18 : 0,
        y: J ? 0.045 * Math.sin(j / 115) : 0,
        angle: J ? 10 + 6 * Math.sin(j / 300) : Re ? p : 0,
        scale: 114,
        puzzled: Se,
        smile: !Se && J && Math.sin(j / 75) > -0.2,
        blink: 0
      }), h = j, e.dataset.render = "3d";
    }
    !u.matches && !B && (c = requestAnimationFrame(C));
  }
  function k() {
    f = performance.now() + 45e3, !i.aborted && !c && s && !z && !v() && (c = requestAnimationFrame(C));
  }
  function S() {
    if (!e.offsetWidth) return;
    const j = e.dataset.greet === "stage";
    s == null || s.resize(Math.min(devicePixelRatio * (j ? 2 : 1), j ? 3 : 2)), k();
  }
  function T() {
    const j = a();
    j > 1 && Math.abs(j - d) < 3 || (z = j > 1 && j > d, d = j, e.toggleAttribute("data-faded", z), z || k());
  }
  function R() {
    cancelAnimationFrame(c), c = 0, s == null || s.dispose(), s = void 0, delete e.dataset.render;
  }
  async function E() {
    var B;
    if (!n) return;
    const j = navigator.connection;
    if (!(i.aborted || v() || s || w || j != null && j.saveData)) {
      w = !0;
      try {
        const J = t.getContext("webgl2", { alpha: !0, antialias: !0 });
        if (!J) return;
        const Se = await import("./dawn-engine.js");
        if (i.aborted || J.isContextLost()) return;
        s = Se.createRenderer(
          t,
          k,
          J,
          "./assets/brand/sunday-logo-mark.png"
        ), s.select(2), r || (B = Se.bindLook) == null || B.call(Se, e, (Re) => {
          p = Re, k();
        }, i), S();
      } catch {
        R();
      } finally {
        w = !1;
      }
    }
  }
  const K = new ResizeObserver(S);
  return K.observe(e), r || window.addEventListener("scroll", T, { passive: !0, signal: i }), window.addEventListener("resize", S, { signal: i }), document.addEventListener(
    "visibilitychange",
    () => {
      document.hidden ? (cancelAnimationFrame(c), c = 0) : (E(), S());
    },
    { signal: i }
  ), e.addEventListener(
    "sundi-wave",
    (j) => {
      if (u.matches) return;
      const B = j.detail;
      B === "first" && S(), A = performance.now() + (B === "wake" ? 420 : 0), g = A + (B === "first" ? 3200 : 2200), k();
    },
    { signal: i }
  ), e.addEventListener(
    "sundi-stop",
    () => {
      g = 0, A = 0, v() || (E(), S());
    },
    { signal: i }
  ), u.addEventListener("change", k, { signal: i }), e.addEventListener("pointerenter", k, { signal: i }), e.addEventListener("focus", k, { signal: i }), t.addEventListener(
    "webglcontextlost",
    (j) => {
      j.preventDefault(), R();
    },
    { signal: i }
  ), t.addEventListener("webglcontextrestored", E, { signal: i }), m = window.setTimeout(E, r ? 0 : 500), () => {
    o.abort(), clearTimeout(m), K.disconnect(), R();
  };
}
const tp = "data:image/webp;base64,UklGRnCMAABXRUJQVlA4WAoAAAAwAAAAVwIAVwIASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIJBoAAA1fIBBI4YkdEZGZmWSmbZskKn/Su8YgIiZAwPOqyrZV6WnZP9+NJP97jUIRRyGvbWapwfM3V0G6lNneaf5X7cKoscCr8GS3kvHqMImK0s5Q/bdWAW4QzpVJcNL5CAzz7NSK8473kU68j/p/RP8RBkySoRHyCR1r29vGzoPJMhpUTii9gZy6WYJzqlT5hkrt9F4AOh93rm7ogGrWdy1InCF9BnSO6D/Dtm3DSMvS2J9ERP8jIiKsCHAkSJJkjkV8sP7PJbyvq2rP6kE1xy6i/wjTts2yrY39if/996/+81f/+XuMv/rP9RdzPBFwfns8cQ6cHk+mAV8dSzgAWB5LeBxNaj6rYwkFAM4eTcdjCo2jS5PxH6CCwp+y6xIA4rHEq+MrPB1PHFNheXwFeyxRawDjY4lgds/R1C6A2N+r7L5ZArO9o2xfcI16r+OS4u2+j9f4YHoCjflsTyg1cY3jFHCIGNu4HwLgq37AAZgP2+PUa+TlMFDO1rDtGQFY9gfuP1sSsL3wpTwenmzLw/foE7W2C4+2chOFqtVH9w3uHR/zGnuR0g91ZHOP3tGp4f409ibnUVsmJsH2A8EAgL9lETz2p+TzULE+boD+0YqBm2PvchobBj7Z2BcsEkI+Go1DSE3XmeMu98v1MsFX+euhNM8fdULdHyRa0oQBDielMxNSt31BrRmF0Tik3HRtySZtq74gmHxxjUNr/uGRQDWfvtACGQWPw8urTa6ZoTe0TPBVYzW6IKcb4/rFqWLZ3G7ITTe2eUya3lC4arbJdkbT2gLwCTV6RG8UAHxKt0Oab6f5PPYGRHzYz1qMUyaA2sfszknuEcVf7qeN4whLPE+AVW7i9vOdoVf0ZWvtNrk8coKNT9G5gWozdw3vFYUfAPxvm60eW/Qxji+9489PNwqoT9AvWk+Bc/bGsUFLxRotPhqoDXpGsZryr9X211bJJ875n/j/6B3Fv2vx25fW8IrJ06h/uGZuHbBHxfpS8z7+g+0bAnM3FvtVrLxjzbzumQmae92/1pjy5q5fMKytDA6huJkrzkw3fcI1a9/jUFpfco7u2fTIjbN1wOEUK874D7Y3VnPWHG7ZM7/rCwxvD6u4mav8TIf9wDVvD661z4/7uhdOoYvLnHv5T7sbqz28ONMTp+87urxxK/FPYcDZzmg9z9pc9tPuxmk7pG+vs3NqZOc+vxad0udpDv/vouNGWV7QLcUqO9//RnL+Mbvv97EuSUD8XdrHvNW5+c7KTdj7XmCgmo8DHOyTtS0n3KgM93dyY3LUJy0vE8Vo1UQ9tD2s5zk7NT3htWl5Yfeu9eHzNIO/7Ql/abHBo4Uah4r/iW91ZqZDmbnP7brVbw9yGhv2hBtF4/5TZka5m+XizhX2IzVdR+6s5xmby2scH3LXaOxPc9SWOZ9HwhvD3zM3eOxVzj9seMSfUafEpO/rE+Zur/uW0x95xxl1Skz6/oW3Zrv7l3tdMyZ3Skz2/hveXuMwmj9sWKcFcUpM9L62HILHoeQ0a9bUKTGxe+4t6ENtMnecOdMZE7yvT3h7SLn/ec8gXMltIeND3h5YP+XM5xFt7yTF0My6t8yJC0XOqRHa45DVHlrMWU9J/K3QvunkMufHMpsbkNQnnO2IppssszltH6VkTvtL3g26IqeH2TnT5HxnhUS382t0R+47kyNckdwPZeS+nV+gS/IfbCtbyohp5WGATml+18pOjYS4QRsPGh3TdNPG/K2EzFu5Qdfknk0be7YCotv4Pbon/8G2sUo+ArnR5m8d1Jw8Zc29kw9Dss7fOqnf5k5vFDWnRjrcgGSYc3RT/t8zzEZk/CgNYYDKktyTO8us2966KM7pZ6D0NU2Y4KMtfDWgnx4pRi38H9FVuefMaU1aIOM1gNd3ZeMB4FxtiExunb11V/6WJt6Q8Za4+iSsJDg7nUw2v2Qw6LCmQ3rONDWrJgaCyD0bRq5PaO7RZbn/pAlXdGy0jS38XOt0/AcLAIH0x4yP0GnNM/ZG5eP3zf+4bIJpfOd3AHBOUhXjDKvzMQyamMLDolmeGgCaYkav0+i45huSeJONprmz0s9n25jK35I573N0XW5lyTlrWCMGNFWVTriijM7R5rzzuqctXJGR9PqkbHLGzYkXoO9oW9KR8pfCN2MrR+ZhWZ632YiM56SXr8/TBuGaoi7NsxZvyKgbxG0vgOLbxsn/DcVjaZ63N4qIRN5ABIUblQzdVBkvRF+T1JqKDd5DCK39dkjl89YL0f0wE7OqTiCF1u41STbfoxS5d7lIKfkLosexxxM7GxSjU0NH6moxNhBFsUbg5oBy5G+58Q4CyXPzeTFkbUmxkgjDzE6XhP/IjGF7k0dUE0n3KEpfU4QrAl+JA78ZlUXgxqVcTS4HlCV/y4kCFZkmWopzFKZnS0UjVkE12axLw1eULaQqck3Tk1ya3DuKs0YUp+A2SS5Op4YRxSmopvDMjeIUmSbQuUAtKZZiFU6InIu1TEWuMRSj4iCjaIXiNfcFLhnFKviNKpMVXQikFo0uk8ArfCVe41Cm/C2vWAr05BqPwpUpVpKgmE2p3WkjZopgBEETWLIp9eoryYokE6qoptx2ySse5MATRBGaFaMQhMxTU5hyCduCo5UcKEmaXLEkCEYMtChNpqg1hBHvSZqC9YkgmCa+kqeJVFYloywxC+JZSoEnqOmmYDmKS4JPcuXSH18RWNXkQR4qAoeitSR4GjQJRggG4MiXzSeCYJpMxjLgiI10LlqKKhZNnIUwqil02bgtHC1lwAv0+IpgCUmUCZbAoXAtCWrdZCUDiqAi8JBGchRaomdFEAyJHMo2pV+dJWbRZDKWpakptADklD5HiiZjgiUxSwnw8jS5JyqIoV3IX5OmeH1HzNOgyUoCFEHV5FqAOK+TSR+B1AwyLDEZghEA3SQ2NkAGze8atpDpqRsYCKFTg5wmYxHOpBKXQv425bKJs+Xj0m0EQbxhO4j2QRJsghvIgf+YEJUgTAjGCR6CaJXwNGjySZgnyYLoYhspyfCoHHNIIv/BAgimibMQQzHxEUTRfEg9ApA8tO4hjJYAsIAcGjSpAUBJw+m2lkxaGnwF4LLJZCxEaJydMLuLBCKcXebxOJZkZXpWAKJq8iDLWcmDs8DTQAw8QQV5lCKXtEDnTPiE40aT8Q4xro7ACnWmwu4sxjVCMF2K8Sg6OIl4wLGlV02clYInHDsiwu4sX5c+x48uxXgG+L1S9DMZi0DjHNXveY+VCStZiEoKVOa5lIeYcWdFCa+OlLODlfFc81CxKMJEAcp+jHmWEj7mNeBgK1sK12lQr7GR77FZwuvGUdclzG6J3uns1Fq6J2jiPP9gimhByT3niEocqmwLSv62BM5Byme5kYaYfbZO6rQE05BUNVppMi6AV+04k6awKF3LdgQjTdOuq0tgNiKZjbLzM1mY5ffHimRYAvEnVF0bleWbH4nSmzzrOcX7MmJ4O21QGc7pK0nqR87t27lqtKGUOm7UOfCER/HqIatfX7oBMI4W5ch+QQstJOl5inEMQXQmR6wgoMKVFNQn8nDZ5EEee+FslMh+EMedaKdvrkVYI1H/qomz1Hw7V8VT0asgm9bT0omW+X+SgfQh9ap0niCqLot/KOgQS+dSLERVrQsn1wxkgH4mY0iiivUkQSYFU/ojXetsZhaiNEoMomrOQ4Zl2dQZHLG2dJ4GXGpdeD6mVLGfsVQEI8gzESJkzp9ysyiZKFOm2J1z7bJkahIq7B6x+lqXnHNXJYhdNnEWYqhih1g+r9gEI8kjkCbj3LMouMleB01qwcKyXB5pxDk39ZCj1lI0TqDMIVyUSgRftnxqDbZeSdF4mZ5PWc5KjbbFU5VPVFSQQPlGlHMGZ7PFlRCNos4CtJcU2euy0Cbf6iZRAnvVZDLOUhdYtGyeiqflE0yRDLmNCE9CU0tktSiRGdulICrwdVZirPJ4AisBT4MmqwyFxphrkiCROEWZsWZkRVBJQDBsCoy7zOg1FUS4LppMxox4UWBuoShcKC5ycqapZWBJzJLBl6JikgXVpxylRW72VCNDV+smD2DoZ4VlzlXJ9QTDYDYqiiEHTVDJQDBNfMUg3hTlbfpdEOK6SI0bz3RBvHBwBFGYyCVcFeQnHDxBLQVLghU4eqOK4TGfZXpq3SQYDrNRKcSKhSIbGfWzYjJY0gSVFATTxFcsvuhCGLbNclwXxLNkEa4Kdg+BdEmw4sWzMuyFQeap5cCqJsEwrYj+hIcisHLwNGhVFGGJ86QJKjkIplVRhDE9ySJpgVZKrICeJ08QIZKeLdN+6Doz1maaWhKWBG4LT+tRxxmyyDRWEmrdxFdM4i/L81xTSUIwhC259XraZWLFgmx2jyj9gmDFJS5Uh9nwNtNEQTZTBMOd2by71Cc8Mk0tCLniFlx9HnWWF96STZJFVadPa+bmmkoWwgXB6TZytZ529GaZ5Bpprq/28v1Kl3TLNdK0y5S0YCvcdPFUnzARrqk1MasWtp53cA3X840wClcEYVvw9XnawVsLGbIRTL5qQXyrO8b7NusGVCNPd0bFJVoo3KhO8eWEDZmTRjKdbmMLreddorZoIyVXQxZpbKPP0+4QK7SSlrFJYhvFatQZNu02NFykJles0ErxJ7ojvEc7nQvXBEMQtkUrhfcdmNZLZpGai9d08Ldop3CjOr5JpvQjxI9WEq6zxbNtOWuvut0mmZZ7XUsxyWblq1ak0+k2yTnNHzbS7ILAvWtHB2bTcnM5qvT4bGTZqDKxrdaX0+7+c7nW6dd/EKEMzfbpbzUdWytWB5s6tN5ctjfN8k4CRk0eg9ljTOZcHWZN691lsh++2cZU02H5zNFU9buC0KnZx3zxh5hqD5vNu5jKrYo/Od2kBt5Qtf+IfejD4AD8317WkfkRcRsbmhdvnvAXoN4WhFZ7IPiD5PnDZg94MlfA2dYa+rp0TJMZgHhDcdEiXgCwFkHjMHJ6AwQA1vIxdAbCD00uTOF50CAOAeCMMn/LJXgAUHi73UPJTSsPAOphwyU0PckA1tMG/laIvAEABEPZs2WuToPa7gGl0+A0d85zGYhvtycR5IhNtaC4H3K3M2ozms6Jwo1KWUEC1Sc70kjoaxYG3ZJ7NhzuMznV2m9HANUaACqTbDZeGI6ja/L/zsFkcm5s2YQLoA7NXy76WwYjdE7zYZ7Q3CQTWmMK1LbwdghYYrPxNGc7757cuxaeZEp2o7Zeeh+RU7igjdF3UKd0nfW4zbS2V2GURErPNoMbdBFf5TjPZPH0hYz3mwwendQyg9MkWxdP4Yq07zKmuskqw5z2E8inN4pvupsEosj7IwTUbMS0jj6ZInFSQ0ionzXJmuvk7gp2P4OI+qJZ1l2yPalKRsIV1yZd5RPX6xPIqLOsdVz8/hFCKlxwrMvhgelxm6XUzwjKsn+kfQ0xNRvRdtdAdRVnUwJobV1MxV/SdmoSwqCr3N+lGJoZBNUXTeJvE0x3w6nhuaAKV7RNhwBCh8/+luH1CSTVGW3uPzvtDbvP+Iugy7Dvf9NlTy1ouT01Ur9dotuabsibuM4wrzqO2/6zvahi2JaOy4nuqRWlbC+sUitI2V5alWb5XlwVZtleZIUfinWZtR4VyRBCKy5UgXwDsbWelkesILe+0sWxgeAKV6VRn0BynZVmLxBd4UYVxQzCaz0t6mYgvb4q5pTcxFe4KodoIb8KelwP4Eo6L+XHl8RKflRJBNMDTUHy1fHUiF8kzdGkXVNWtxK/KesazDH1+Ep2XGnNUnY8jibtcmndCseUghEdXRqT8TEVnJUcV15cSo7H7zVayd78XqNgBEf/fvNMxsfU2Vm5cSXaw/EUBSd5jilN8HuOPuH3ev2sC8xGvYPjUj/pDlDdcHnonecxXB2eaM90T4YKyw5kBNM3RMXMwGx0cIbAgontm+cFiDeHpgbQjzFaAGf6wDwCCBc9w9OAxQxdUAUAP+vDZwgAUaEDmo1YjHuE1DtATIg3LKzcRMWhSvMCXdCZ7o/ApT7pRFOnhCvWI3h7yeClscsOBKZFye1VC6/1QbE7mFZLzpLj3VDFraV/ap1jRmwwB34aCj8wGsEVTIZYUb44bENoPc1RQXItMmzI2+UhqSniW+okfM4X9QnJF33QTClc0cxkZzYi16ArqkDqM30ayk758Ri3E7O9+EP8JqOdB95nR9ajyfd3SzYTbh/1X7cfeMt3px3l6XT703JsTbn95KB85MH35vN38XJj2t35gs2k5fKd024G4A3K9GvZ4sK05eVnbAYwXXInFyu65k4WQ3PJ4lfjdbGia4bs9oNlKEOehYquGbQvFziHfS92ls2YWeQc+L3IOfB7ibO/x+3P83Nt4F5fzc7ZyCk/zs3O0H39fGZux872g3kpG2P369NZuTF4rz+adV+OnVnXCtizrjWwuzVjP3pnXbuNNeCH5zNxaxW4/WKmHa0Dn13NwpmVYPnudAYeWQ3efDVLth589tG958KKsHxyfk9urQq3j+73PVoVc79vhcx9vm5WiNtPProb5alVYrm807fbWCmWX756d5LLC+vFG58fefSvVWPZeffEKTa/lY3VYymv2Rwv17n/+0/oST1hkthRD4jjJpEEue9q2L+m04NH7qsaxEodKomQpBpSTTFVoSZkUhSReioEjRqoSUxVS1WuqqiOjkQQCLkG1NA0oavUoPar9qR+p/3uuhBTTDFDriESRXVMBKn/shRbd4UcQ+zDGGTE398H7f65X92OoUuF2EJsqbvU0E0ljiYJQgukqKkh15Bhf/RhTLXv2jFS7KpUtX3aB6gh15ClqCHHKI4jCCnlFKE1KcfWda2lqAaHSRPUsA8P7NNMTIcpmZZy7KrYmpQjtNrqq+Dh74SUIeVOtQW9mZZiOx6Kr4opYziepthSVIPenNXWCbWJD3d1Nv6YFqAnZzOsKCugH8qGEXwCgtHmUxFQVhQyP8uNgLVS8bWXGa8z2EAfUEC5t8uKPWUA0H6op4cBwKEUStbnsQIedAXp4DSjb7zMmg7O8Dlr27zuoS3QDV11wxD2UwkL2qy62qxgLc4jbcsvcQYr5csuy5qu0wK045/z9G3bse0MwKpQRgv5cLMQRitWBcBpO7ZtXX1OxhawdrpKyTc9/QNdwdrqmHSdl7tkLIACK+iwGmu0WchLX7+QDaOOChYUWAF03uBQp2syVlugK+LvCWedgQxAxyrrjNMhY8gAa4C1RQtdbSg/+oNfbeiKtWgLkNMNGYOdccqqYwEYcMoXXM6mOXr1sidl1RWsDfj9TnoztrkZ7Vs//aGcpB3fvOaJM5AW6KrsIazKib7ismbVR3PGGQNvduyqY2OTeY4clQE2bO7ZcwHnuDzmmHTSsbovedBAxpljHo30G452Xv4sH9u86qeGe8jPPYD3OLJMnt+iVVdAJj/kvAP+G5z51NT9pYH9BeccYPwqn5fTxjzSVYGurXbOG8xqNDyjUckgyGCr7QpWXXGTUffjdkom80Ne6LtZ1LFzRMYHr7rpqpTue7zbj70pq87BbYdVX+NMFWxfbZXVG175aKvVquusenDGBzsda/LtsIZVRuOMupABzliRey9cdcx1Y1jbGXqMcNpC5qEyVi+9bKF0VQBDVuOMxhT05fB96vG3onFWVwKbhRU448xDqAtrdY76+a6zzrJ6mRsfCoVsgGvpZjQ5/ejVfL/b8kzpio/54AG6GWfFajRGpeNM+xS2nLFWk9Go0M04K+Ct/ypdrXhk/cLfLeZDjDP8fZzVWTOZC5yu7HQh63S6ziVjfHZ1M/x9nMnwTObLnazGOGPIGI26mYwzBnBwZtVVuXFGhYwtQAQWBmjHsBpnbj24OLMZIOOMcVajyRgyzmTU/Xoio8Jq1NWosFrdL7PqaZmLra66wukKSPmQNUDXGbrqqnOx6aqr4sdXCqtRV6PCavztdsa6+oMqpKtuBjQ+y7OB01VbSEvGGZ0zzpi1YW11D+z7+9BGA86qa9iHe3p1vh3WIaUA73ebM87qwAc+XzvYKuBrnRULgW6u7MCqHeyf74kv7Wac/myHAqsVXzK2wBl1nF/bZSW9eHWE4OBMNi9y8WZxxgD0mF5sc8f6bX5tGmegnS94Us72sfXHH2MyTnlklZ6sVQBM9omznMGqXZ9QHllnTOYp9rGcdpZ9sS+XgwKrVz1xxo9nUlZd2zpSA/ajFjLZBz0wi2F1ezugHtu2q7Imc+95cHphv2TJaeaHP2666ti2eCZtbZN2DBijCfMsaNFkMpCxTdo/tvmQth2r6+e7/L19z2T/O5q0XZV1yjNpO6cYyCDIqhtG/JbRZtUFBgOZ42ybZ9Ypq65tcIbt1zwfYMYGsAWs7vGHqC0nGSCDWD6BCQwGMCdrqx8y9xSgHSAd86ZfNXcRoaza8sxj9pS5q9E4oxFv/+k7GkbjjCZz91P2jI9ZW2W1MF/3nUVgq0ALaTuQAXy7IOMsKqzYt/9Ujg4UVpPNGOipGcCAbcNasGpf7ntHaWrb+EawAko65pUjshiVyWF7Tw5atJpM9pijbVZAgd5M2v7xim8eIdL6Xe7ac80KMs4YzRPMz/eSD3s+PhBNxhkDPV/Zn/2U/LH5FyRITQ+znY6PAyi86QMw4m8yOuRCVgBHjZ12DvKKf0eEkMUxZtMVGf9CEa/yEZwC8wvsGLoOmSPoDP+WHBAIWCXjjHH6G528vx/xY85d9Bt0JuOMWXVY/lF5qECABzpUI1Y8yrzFNboFCqMDnwyWf2MEChpl3uVcNrBi4SMayCEbmOyBZsS/NwIdFyBz+Kv8jHPe8xTM5QsT/uV5u0d0vlee48x3fr7/RXLp//3PX/3n/2McAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOwBVlA4IFZwAABwkQGdASpYAlgCPh0OhkIhBHJNOAQAcSxt3//88/jXtmVjIO489Hi0WAMEB+gH8AnwVj9RH2z+3/tF4bWO+rf4L+8/37+//tP8vlc/qf9x/On9e/+X+e+6D9x/sO97sP/keeZ5H+j/5n+9f6T/g/4n////j7pf7j/Vf4j9zvl/+hf9T+a30BfxD+Vf5P+0f4X/sf4z///+36uP9d/d/fF/cP9//0/2S+Bv9J/r3/C/xf+5/+HzJ/6r/Vf5L3Pf2b/Of8D/Kf5P5AP59/Yv+F+e3zV/8v/8+41/lP+J/+vcD/nv+D/63s0/67/r/7D/Y//j/c/ZH+1H/p/2H+r/9v0Ffzn+x/9X9pP/r/tPoA/6v/19gD/i//f3Tf4B+6Htr9i/6L+G/6k/2X6w+L33T/DfsF/e/9H7J/kH2T9+/KX+5/8r/TfIfo77JM1P3g/Kf3D9tvzH+5/9//xf8j5U/Nn/S9RH8g/lP+N/t/7Vf4r9ufryjr6eehN7Z/Tf8x/e/81/yf778YvzH+19Ifs1/z/cC/lv9Z/1H5ff4P/5fW3+08Iv7//wP2Z+AL+V/2P/W/5j95v7j9N/9d/3f89/rP/L/rfa/+if5j/vf5395v9P/////+gv8q/pv+v/vf+Z/63+a//n/f+8n/9e3T9sf/x7kP67f9r85h2UEfAuE4o0VwZFrKgj4FwnFGiuDItZUEfAuE4o0VwZFrKgj4FwnFGiuDItZUEfAuE4o0VwZFrKgj4FwnFGiuDIsFu2Uc3R92EkEsWsqCPgXCcUaK4Mi1lQQKo9eqOC79Ez+XSLkYuEfAuE4o0VwZFrKgj4B2UAXBqx85DeHX8H1E+swdmJyNxsJ37xi5+VNRGth0Z8HW++rH6bVmD+x1VJm0KMrB5b0NqUGBSgjfsxHwhcMP27YiFIJYtZUEfAuE4o0L4e+tf36sr8YIoN3U/RUvVI7D9St3cuVAf6TwXhOKHb769qMMB/9Mm5fUN5iGM/se1s+1kdrcZ95dpKSd/oSW2gw/8snZc9Iy7ibFaLhHwLhOKNFcGRanm0lOKNFNPy70phS2V8JSOb7RP8kDg9nOQ3I3PP6sy65oDx2tMD28TGfn9NpN4Xt6aZwND+2a3a6HnHXjqzySCWLWVBHwLEy7eiEQV+lTnAv0JM5Q0uIGdXaab7VSHzn3maoYHQd69dkDLbdiuo1j1KEvcfxv+11U3PK/cx5ijnFGiuDItY9ddPPfyhhkAfaCO3PKz7AecsxbBNOMDpvPAUbrEv04+Bb+gMDxadXErTlPIEnNeN7tKKiCFMv4zjFTqUZPxhgc2InOE4o0VuO5/wC8D0YWbxrJpNQokpPmhXHI2F4WNksnkwAUT/7YbATAGuA/lBS7KZd/ErSm0Co9XKE5dqax/Crn0mPCJ+yYrTTuIm6G2cSfK5NNNbIBJ/KdUaWoSBSK/4NQv9L+LkWsqCPgW/SRB6iLLq5/+opU4/4z3hId9kzM+Zk3mmOrEintuS8f8DkYUKrj0cSonlh8EOqPM/6KDTQ9/6fbaZ8laEViB94lNhmC21NYp9kPZOwLNI8/rqo6edf8Dp8f+3S1OUlBHwLhOKNC91MLPPkm+07JoH/Wl07CPfgBj1b8ScJd0tXRs3jkSLgFuoq9Cq4gxY9RvSxKIjL8hnINkPoaHajQ05hhv96D28MzBTWZ8AUBs1alXMQ+U6L7QkY6hFvx7U1u/sCs6noljDeSe8yo756uKNFcGRaluht77Ux5jcOK5L+zplnwNNsPBGzXFgw8uDbaWy7p9hUTrH6zhAAb1dCZHiYaH/pa2bGDng46bFecWHayyVOj61dCMpEp9YU4Y0bOUEgh2d2TVm8VO09G9Gr8SduaM4kHwPWFmDXU8X0yrRXBkWsqCC2HIdwbKM5MwqNY9rVNRCmjH8GoxMNs++/pbiVsI00iIa0pM2d8Q6pJ54ji7QlJi/61rsLxwmZbBYpgT4bKl++NFzauDhjeLTnmsiv2mha2jvVhYM1lAjt+hYhQf2ho/JIJYtZT+hONBaPf6WuleWwXUsnQTcl8YSugl5JDkY4azg7Elo7+skQQfrPNDMr5lgCXDKmugicX1PF33PbbETdni2CDXFwHTH2kNua2QZrgB8AC5U6BncFDYjVNVE3cs+93SB3H6VmkzDRXBkWsdUVPNibXIj9njtYcCkO49Gzp7h9oyPn8AX16WUDIy9C7+kjIqW7q5g5dMFhbv9nYaukfThmoHq1dJxYGVa8qZDUoo6o79WI9Ws7X9SnD5vQBNAHuoeFLRkiYg9GHKxfhMul4tZivsXCcUaKqKiQqYR9ZxYmE92BVx5Z0omUO+Un8Z7qLieNBq09CG/ShIRrU8GL9XpxSbLENy1MTD1qe42XIeozNp/ZbuW9Q+OvE/29ZcgVgIStYo0VwZFrISj2DF+mX6as9PdLKD0Rz4/bVg4E0HxqynM3gBw4bGgRJhnVnMrKHdFeKk7MSPo2gHF/+e0BLjZgWUNNYOcOPyK8xy8hybHfp1+K4Mi1lQR7j6nVB15dqkf7p+lM3tk6v+BY0v91+o/CLrPZZUYfzyf434tYUOXy2jKncCLkL10vNZkUs7QTycE1um2+n4OHaZRhaCC0VtQ8RFI6RIw/TkWsqCPgW/Q+8LhLTirCenrmvlgU9vgAaS4bjV5Y/nXPhXJEw6RSwI7xisrneArCpF6zFljupT+LqczOPSGX7+HR3R7RQ5DSSJeY4uJnFmO1KGjpJstfGSgj4FwnFGPmerJuOYXEJAfQEfnmEiLbPNBqX91r7J+pljeErGidqnxKmDHx90/IhK+A6zcCa4kNm4oy6m/LWR/z+NGjwb16GjKNtXWkLT96HbLrSe/SmBvNQZt2SoYGq5MAelBHwLhOKMlLpnqZjSouCPfjWPbZxi5nhNHpbSEsiKqqare5LS5jMfbCqvrt0sXAgd6fUVLLNlwutXrCPY7RUbvj6fWd1nt3oQiTZiFBzQ13MApp1bvhVlvfrhrC+y6Y7wpgDco0f+9ghHoDpZ4ulf3VTEiJVrQfYRayoI+Bb+qYSExlL6J0Cq3QrCw8izPLMnsWMDX7DCjSDRW+CgehHcvtVhulDUzbu7I4coJ9fsxRfCtUc1PFCuIhyEuR9kWXR28ZcdoIEpwfg04BOkErBruviXrquoUQUfRbqEdPYh8RMIuE4o0VwZFrKXWVBYcD/GNYNzkVpocovBe0kuY08ECx7aHtSSsKzA4VVmZqcvtvO/ZZ4SNdpCCHVWg6TI0+E07tx8pHhRqyX6oz96MyuAsh/tRQKpTxfWFkOE4o0VwZFrKgj3QsW8UHAT5eyLZwTFTTB0Hc5xwaUD3T1lz/YPH6gbEzKX4COl4/8d5tDPw638LWRRqOmHuk0XhT40xUXF3t8ywB5fHSNQ4yXNJBiUCUHQp6qBcJxRorgyLWU/wBds6gn3k3XOXWBS5YlrJ3Ut5/a4WKzZC5mftnvetD+1pHGjvrPsFQGvIPnytKTG3iyMp2ArWDPPEG6l/nrHgG8sxQahbDuD96Z7NbjweCID0MAli1lQR8C4TijQ2U0orsSby3/9o8vFbZ0jCPZH/pAhS6et1VGUKfvw2pO4hanYJfS+r+Ivt6m52U//dJst6Lmy0c84lag7WV0bidZ0x4fH0F1kn0WJuk0VoGcZw/Ssikgli1lQR8C4TihZ/SE4Tg9wqv/tmLhFYmTe+8dpy+kZkxhGs67t1qUiTGX2ywud4YiUeB9tMm5G1+SQSxayoI+BcJxRoqhKEhvfz6ByXFwftCJ3jUJq2kEsWsqCPgXCcUaK4Mi1k/G2pJHpjHVQ4Q0WWCBcJxRorgyLWVBHwLhGxSexSq5VCfGKg3+mjpMwFnSjKQONcja1c4G3TrSsyzLSbcGMmtq1tukEpHedrypeZYfx039iwOUWRw/TFcGRayoI+BcI2XrAxYyszPlxm36CxwtvZhcJrNl3Cpzil/wVJ+wSuoMEkXIUfgU4DcsElxZ6S93jWMdTPXkSIKuKNFcGRayoIPusPHaINqkb0YtIua30kotuV9mTl2aH7skPx2Oi90ihSw5FJUY4+oWEQac9WBsr+0Viis4wMlAyraCqz4mjPZ3oP2WWzU7lNtLVQS/WN34tKTvUw9Sf4FwnFGiuDItZCXFrt0Jdhx778xrJe84Z9qFnoczjaqvo+dCHHvbWnuv/1+imbVuW4p/89Nt2mt37xsLbXEfAuE4o0VwZFrKgj4FwnFGiuDItZUEfAuE4o0VwZFrKgj4FwnFGiuDItZUEfAuE4o0VwZFrKgj4FwnFGitsAAP7/YBgAAAAAAAAAAAAJz9qe1wi0eQH45L0kLMrBOEhtYFnlLzZ7wZc/gsFyLiEwatJ5/aW+Si143Zskj2W16K1QcN0dwjgEoS41oVuY3+uj6LUakJC2hmt8stIEdESYjNJvckI9GIB/CSbxbogAANLL4ZqMW5JXHOooQGQwQNy+fRd+DADqt/kr3bRnXH0hvkRc68ndG+prjTtN3io8PDVH1sIWwEYeqiQ2pt3dnTgs3nM4em/bOe6BE+7VJu45ChE/y+x/cgV3onJa1+ocXkw6gih4AATP86dPrKZzznZR1zTde7VWNcwadvEk6ogBUCWSR3Us3If0GW2D3hlxxX1+TN/98jYCYnFHK7KrF9Pxa7BBfH5mLPq5VnROzN2FaBtE5aRVJ6UosIG0Wj5JZs4GNk7aAxuhyNr2gxcN+z2OczbrXaV/MSW9p12u5kbjcvPurbDLdQ689dsmry0/ZOIMtlWfCbJM7mBciiP509fRhKPEQfDmPk741Abrc+DtEUuBgT4wK132RPVDR5yR7wDEPxpIi1uFMMvF+qPtq3R1Hk8S9jvVbJVL2vlkrI2rn9LwZInrS5zSKQJ79wxbPmDo/5lvX2jqCV4DAzn7Da7fBG/DNuClKc+ySWr/VAzHATi6leHfQDtFQSSvogQJ1cJ50KHNR7W/7jYiwGBlb2TunI9y1T8PJXc80VH+NA5N+q0KA7qC0P2RHMLV61P3YWuCSuQ7X/z4HFwFfStHR8C9rR6vFJwtRDHWe2opmEPbqpBIbCHamXXABzQ0xcQNn3i2h1JDcuTOlBtoJob1LYmCIpGnJh0zxMougQiNPCZEaKVWQ3B9bjVPbE1+MzNO3UCuPzXsbtUlXQDz+4sVKOAZEkHOmuGYWEiTmxInF0wh6fE//fKNafU7rz/LCaDvx8tEdsCYePNZlETPUguQpUVL8m6yqF7JqvZXQdywVuncthHVn85eteU4CZ8PP3wJn63kqaEV9KTr/T4jdqun23jW35nHTnMbu5nl9Ng7zbggn3QFh/EdYnXszX/4kkPy1D4QVRmIcNOV8FoWh8/azuEiR+VSfO18TPcNACt9b4+rqRO641EPl4+FilA2O+SC0sBycEYABigNqnAfjRLbnh06QPPiGY/E6/OHwCriYLpFvexy9mySd1LwwQOlMDv5/nTtgvCzw3E1NphwVeDOfSzYTsLqf/qeb9qHL3Zw4ktyfpDZ4MPpvuHoNDl0wkusvlFJNYTou8WKL0l4Izjpqk2dmx4pZgj13y4OEUZMtf+jp4naxGKFXpn8bEpd7+lZyA09+2wObF+yD8+Jj0B8kkV4/OQufDHDTSsPIKJsE0X+qSdcKBuwu9up/ZzBLmaI0mRIrN3NlN68I+F5N2SxN7Qj9qYDBTa/NAksU6RHxjBfl8Yx91/qr/Pz4mq41FDo64K7K07weTw81pd/60kimwX0LvDEk3jrc+YEt0oJL54JHuvoeYeGocQ2xtuUZq+4U0Zcf8XayISQY3hI8EQLKjIhJ117rZ0Zjvac8t1tC5cgjI61zSU8h2PH/NF7XtOLwXdXKrVXtgz0hyDpF8ew7D6OCSnueftTO0DWvCKZ+giRM2KK9CNuESPfc4jQVp3wX0ZgQ9k36U7cdQxHZ5peCoTLkyi6TWqyO+qlSZYqDUCjDPjQuSf8phsqftXGkEyEAwH9pe/iFqQGHOmCH36BeyPvOQ+l16+WH14RBhX36RDbqMT/VnRIGbtaQFrt1xRnZRebNpM3WUMimsx2mSv7XA87FvVgkScL1DvLo5Z3NC98tIC14ka4omHg6ZPkadoNT247gSLeDqqgx0m2M9XkzqDm9DyO+7O70QycGt1Tv742gBm6P/ijAe4s3eWF5iBAZglxKT6qg/QleCeDgTOOH5eaAndo+/xmWykUs7mhla9boSx8j5Irw7qwuyokNGFL0ijxEnaluIm6XwdRXgV7H70NhiOK65rO0dLnYXvF8GROp7K3hkEdjIOHndCwCRwumhJePTAodWIKV3LwaUiSKXODvbhu77qOuZusV45eRrw7t0UYE0OYD6s3BbTi0WWJuHkwSxE+7oOT57Fg7YDlyaO66VtoYRJTWinN+AwfbAf2kQyZz+mspewNzLenb9BTvGGyTLa7Y0b5P+dhW25RlzDomynBeUYbzY6OqHRTTddwX54xptNozWcuahUgNlpauqLFJjgWX7lERaWAfamxZoOG2y5z5m+Bav7C7eFRARO82XRczq9xW6RWA06v6UZ2Z3G4frv04qdaB0sJrYrzxWOvEhyBl+5w7pJ+V1Pn5gSoryR4RRTyQDo3QHAXvlFJmwYsCcdX4o9e2sIP4n+oir6vcGvU6gizpDm+BOpOh/A/oqAG2m78KT4/dbcMMjr2k+JTMil9DPE5EOfSOOHis9QhnQyoNxzmG1oCLvxICWDDk8QawyugU0JrG4OCqmJ6W+ed1yXoV5DW6FcElSZ8Fl+ipTqjbBdjNK5TtjqnrqF0ji5k8lGHe6jjD0BEXV9lhAZUcfvqu+jDtrgCC3ZhQfWvCcAzfyrODp6s94S9wDGKBe7jqpQFSUxcax7IkbXw53hiP6vC/thiOOUb3gCGHf5l3fApVwyDSb783uviMthYdOZNhP/HTwbyoaDmveASJs5USuC+++QqTRhl6E9A1CDnCeoP1K5tHxzxYdjrpcBvNKd1ujTGB56thlhFtPAbS0+g+1yCnG/3Rp4++GgJ50MLuRpdNHrAh07AMBPFlZAG6E1qKl8NIXFF/bRH/X5v1P8NHlkaQVobmh+4r6MDnBVW5PV73dMT4J2eZAVz47MouCk/y/2fFWGjojJOB6K3Q1UzQD1gUVkx2c0Tveldz843TvCfcdnDDIBeCnlqBLjIHPT7PSyA8oDn8EklCiwJPWyQuJFhVVj56npBDv/IiwAnv5uAABT/4auNnCkgpnNIEzan4qKTfcI59fTQeI9udp52JC+5efG2rYeZoLVWmXDW/Ws9eSonXc1n81S6uoVb4J9oDZmYL//8dGxQXLHMcHwdAIuaJcJau4kfdl0mGAjQydIZ+iMuvfSq2i1IeOTLYls/tzkjj4rSXk9DJa0aidSeE4ZUaLvmaAJO0R9nWw/shs86Qokm1ndbRy+i2oxTcKJ9Bheb+HG90pLnizpWilwmS3mZbddnqOKQEipVzM3kJymUciO3XqQwvxzWbawdQ/dyNI2J1KQw++QEeI0fLQwGp0bHw7NhKMVsV0dhkh2wrm5rCzKd6hF9Kx/l99KoPb/546dNbcXar8w1SRYqUtzE9K915CdYQy+/CHDHbtUtb+Y+YFJewLcNhFom7kaKD888MTeCDsuKUHJ/n9HL6gPITJyNpFc2k2jOtGIKYL/2R5Gf0DJPqjKlvaTzuNWFfn+YKKcl/w/jBgEwtLv3eukNCuqdUz1f/BTNRLT0UVdCj3UMgv47mNqj1lSVzkvTaPjD+Ehjp+eGkQ+pSYPynLJ8UHSg0JK31V01cU93pbKYqld/JbKg9efZ+1LThJlLFZVJd2+GZqg4O5AQpwF7/Urdc9SwRX1eLZYE4sPa45OXvHoizaI5Jju2zBIxQ1+0VWkItRPTeVRrcRBzxdtkzTnTSSi+Arg8sL/NwAAeP83AAmkAATHeMRuA8JHc4HslGWSyVKhzRpmqZC3zR/uKRdTgRhufWKg4rkYgoyYdepTWx9Y4HLOCQCFQGtqWbTY6ykK5vWZUBeJrtzfi/dGXs7rPovJVdG4EI7FEG2dj2lWjzsOExJeuYkyQRpnf2muyf1WBIfM9bxCSNqvWUizurLNR+MGGpWePMTnmUiB6X4/Z8ZvGCooCoRjelIBrjDpAMb7sF3vpRYlMJE0554RrnHr9fM7tKLEphIdITC3IO514xBuMA6deFtV1zNGWrNeGDWLkqqmbygZv5D/xhutaK/pPsj11g7PsdQ3brr8VwsCl2LxpPE3mU9pbHkgY/Qfh48pudz+NS75uyuWaTR2VnuqPeFPIvDD4FsebYww70P2x90jNh+0IjrI3O+017HrPh4RjZ+7q383cpnhjwlxRESgFd9crC4+3K/04ThyoNvgx41a8e03TGkXOrqcEC9LZvk8zze+3mBTowfTHiutTmL5OzrwgbPAU/pMb9J4jSTULa54urftHPFEiybZvZS92Ef5UvErEnDHgv8rPPWhQSDk9Cy5s/3D+Ax3so4moKBZjYXuGnSX5xZ5BEEEfYhNvRtzCLajmUNs8IOBQlcTnwdlFjGHvzMKLkP9YHp/s9Gu4T3yTtbhbqlmGgMWnXM8qt9kZQkwtlXfuA+/1RfOHs/83BRfzcAACaTzLQjc1yAKmIdF2+R6tPZ4AFa/GdboVFuI+xsH32r3LY6Jp4yoXTVpBRcmK54IebwM6OUcsRrijc8cEd6r8sleKMzsCLHmFsikhJ9O/UfGoHpFY1ETDhQTHnExFYXIHA9HYUOJldBsRnTJrTfcM5Xp0sA1F/wYHUr43tBC+kPEN8b3mO0hl66Gale7HK8pes0gA0SpOIMq0mAFlYACbd2j+QzTYHBZp3jkoLJT8FQ8G+ZyI/nT1+rsUrwDkhVdOkFeIumx5nKhnrq1w7b15YhaJFYCXtOdfvhPLhlOdAKDsNF3YRasl4IcNZGMsPbIu9VFq7CHsMtyTBIVcy2Qo8TOnWC217srNCp/ICD6Bt9IbHpQ/7911idO5n7Wy2FvQ324OtN3jHk29OYmJy6INedQ2ShQJgZBnZugiSjF/fCAduoJLihmw+rgRa01xXcShEXMKHF98cLSyO9qXMqIHX1XdjVktwwzFSVpxIkeQ/TDK0VSaSgFVVV7+MZyWct7LhjQwex9KhAoKX0HmiQHhrlTcmFzcXYzyGZdLzuG7US4K4aYKsMGiZfJUcVX/PEVReu0b6aDI5v0R8imoMa53vXHZ9yIoOjnXkHsnpRimpMe6/4aqmtJTJUpwbzPmlE0ickPguTjmCGgrWggj+AaGCDVFa3rr5Nq3OuoC/JjP8/RyhjTY2abxPjkrOolnl+lsJVkHF7y3sihUGohRaKJUzPKjkuNEAFLgc2lI45x2/YcXM2F+BWwoNVE9oCEbaoYjgCiSBoLlHWhGpUX5HdzgGT/jsjYcOX4lYtTkCL7//axlQD6qzOBPpHMnJZepY5TWsSu2m0hOHEVWewb94lJAXBf5q1z0QB9SFRIYWVxvpmt8w2otHq4s2GAIeYr7kwc7Hogeh54d/pmIGd3/d6VH7rHcXWwTTveyJ4SIzWEO7ZaAuObcNURGWvH/dmMUcKMoFUSvGKNvy3zfpaodH3UfZFu3CKmu9R+ZvKIAchAnjsnr3s6XD9Dq+dXqGv/q6j7KuvZqHO8+L+PZ4L68wCIbemKpG+TQLuH4gy8c6Dh4k48QODnyKoo+5bhuQQAx1Tgc7M4pr4UaLrPLRm4BDueA7PSoJVkC7im675rsgsvg1NMSx5LsjLSc2c32S2779LLOyEq+zgy/JzCG5sagYPTa0nrNhWZvFFvpySt3NVhbAgaynQlaQyuyMP8tQEt8M3udP1z1w4B0qsJ79QRLvG+xGMz1J+jbtxnSTz9EqkX3Kz8Eg1F85FqUiPRZ2laJQOwlZIG7X3yu6MpGVE1sVIj6q8rLt0TTTLEPSAJa7yS6vT99P7+blLmSp31YXlf/ooCAVm47KvGn9p6iIYEJgh/nIC9OCnGDZw7nr4mBgY1hiYxrcMKiBWzlpPYL2KF8w+rdqCzgCkV/fOy/JQbscZTtvoVf/8jH9oNpzOFThwdOzJLPp4QG1LfxtIp6nnN4D7Bo+cYMZ+DZT4KiF2day9iwfJfHt+jH36C0AbiKIQlf5GPH+d1NYdU4HHytPtUIbdjMVwBUhFFIXjw7c/y1pflnqI3l5QrdrZ2o7pcJhdTenSXTUGgIrWrZkx09V06TwTFtv3+SvgY7/p0j87HM4mf9gAY6r4pfVfT581V9eOCgnqnvRzR3ubZS/mAdvJf7CyxKVVTlTLOtGv4G+9b7oQ6Zy6hi4zh7Cil4QnjXPPa1ZNTYydoY5nGoS1vKxBj/OiprNSnAcZ0KgLAxn1YY16v0uvFDdSxqp/073HwyfzkicXX+SIqFuD1lZ/SQk9Rhx/u9h8kp6Y+FlV9WX7zNUy0fZEgpoOy0uLlmtL21N8uckMXS5QQhqLtuAHONnSTyTd9Lrhp+y72MFzSf5T4Uya/+15oP1yPm0NqOcfRzNrnLdCU7933uI33xa9rSz+0Bpn+GI2KNiVbVQr2+X4sX7yaJOmNsrVWUHi2sGoi8+zNfLQhF6ZSijhKGXtqm2t1GFfCg3M31Qj2yq0IVA2T00y+B1vBmL8q+2CpG7KWx41G72aFxd6TSFAEhip082NZbdfvkyqXMCrjsdWGb0JeUrRModqJsVFOGuvYjkb2cFYQLU4U0oJ4J4ot/VHydNizoBbgpFkBgzGzQ+mXcMflx1gk1SzLHkRdfuIdPxF007Jt4gnJuyVpFs/j8HwXUNepLNwgLGM+U5VI11wIZci1t+v5q8O1sMF0zdrRtvCc8qjvtdiEdoXbTJIxYr7kikTsx+INkJxewKroYFNjVy5j8d0E5dKCPWK428kio9t+GL0tGodKCR7oK7Jq3A7YpOXSaMempoOvrg0QemjArWQJt3E1LdBQLf5lax/lfAg6besAotLRkyh/kTvJgm7j6OWin1d8czFR7t9I7RczZtknlLD23hm37p+6WCdnlcsSux7Sh8+22TLWdy9IalkLfHct2n2jNGzSaUXYZlg+nrMk7dgE1hso0OiFo+7+4y5899+F7iTc+xv/TMXkFxr1rk90lx8RmWtMq4lVUMLoECFqx5V6z7zssiC3en5pG30Qx9iNBJkpEgIx+o0Uy1ueYBdgWxA4+kqysf58uq2GCjqSkXIFFgp1wVUHQUSzxASF/gflYp2EVKjJ3+6CGl0fTGr/CAUvQmY2VygpA5ABwLIBsJI1JYqMaP6pgYhEIRyC6GXzeP+lwab4L3A/CJR3aDbf1hxG1pvesNERNl707YReDt5lgKaLWEGNofRPrdqiMMl3IA20/hzYAZu4SHgXOgFuj29qUdiTuwbJi3e4RbrC4vgUWntZY346ISh8B8sF8KqKV0+/UKbxRv1k9HAHJEWjAgHMJPHw2jAHxOVjVWs2BTPTb/2qXam3C2Fo8GdVRm04ADhJ7XeoDw+BTV1zC3RAwpiuZ/CDzrhaRzo27mv0SX2M8OHG14GvYcSWQs6gVRdSD6NHfNXWDrn2ZsELY1FTn+GhL2vwhH8duHOeYqUAwlP8UyYiMidXX7CHhXr067WM0Dpu/FuUmSqUnX9FfK9ZqBOuQhFywrQxBkAk6s0iu2aNvEYGun3XTLbbjSc89zoyv2RBNMeakMWtm+JcqL76fg99Cdp6yOl8OC2C0fMV0J9grONKw0VIfPaA/hEfw7DMB8cSw/7TLDE4n1nzN7ZZonv0KICkkkE38D5Q1JATPJVAFeYhxh8Qr9mdTUHVTgkXm4Qe/URfmNBCav9hFEqIAKg1tWZS5vcHKrXTc07nLLbogae8s/MraytE3JpIl3ygC0HNZ+LywsyoOPMqrJCjTFSkA+EMLRBjglOMx8BRdVuxTuuD9eZ0g1TGdSA/g5GiLRe3yZD+3sTd7HgNjW+8kbgAAEit3Fx+IOk9nG9BJfm63zZAAl/8lD7j1Xq043w2kgK+000ny+lUEyfg4RYf32KwvbHeoT/4YYVIoOP7M5pVDRW+bGRs/O15HWXuF36SOUgkgLB1rJEv8qPey3NCQHOu+VjEACrQNgF3WBqzyW+A/tn9uRhyyCmBIQFKyn1TKtIgXgMpZ2ff8nA7oeNe/HgbwQfP+y0zDV5F+Lrt0Q3BAuDH5kbRDslAO0y5MsQ+6W0EjhlpUW6WVcxiw9ZkpT6GkdJTUZjr1d6nd2gr15IL6WPKHZZredrYY3ulj5auJXiR0IfxKKCPPQKH6hlp7EAkkH/tvXsbhA3sDWbxoGqMRkt/o9SJWdmrT/GYtYtYYLQux4giU6N2HeqFQIiXvoMrPUOL12d3GeKJMA2Dkx9OLefPV/ThISAUpfOztTm33kHkpBndMZdXkPu5kD/yMlyo2NeC6OMcmqzJqTzL6XeG/94IkZkdo9jlJt/FMO7m+FOyG4eG65OOQ/DKAq0tTs91VtXMCxhk2Lk/4bU45BsBE0CkvEArNYjuCJmRGbCxH+6uaxgA9zJEABWdJSXL5RoqQ8ojbjn2xr8gvepl1saI/TEEnLjcDjPOKUlo4572pQgbwFo9zv6xu1JS1NnfLJT3hD2VpD5ZKL3w86tJYhmzd8GCUaaOWGErhjNK5FlqGx5ED3w545rnGEHv/v4TnPgqcgxINgUXAtoVh/y9q9/M34rohouq4n556yGiBpIhCiwiTIHA7LVm5xyYOznofP0LWq3R/CAsNayYsTCTKLfMQOJBwMUtNihSrlOXcAS7D1Nr6dg5VVnxMTXUrpT6tRaIwM3SzriWp60k7G8jdP9auhYtuPu8zvD6Na9eyHbxTTaG+eM5RDyw+XqQPa8/Opnk3oOz1zEACbPdYPaB2OedbNGnAufxJDHjSGuxF+9UjZsWc+4dzgZ3wPoWeLqZKHk6z0b3F1lzOBdWjBYtlXarjGQjuyvOQV06d699PYlNFUxQt7pfVvdehbWVx4f8MWIs8i8JYl6BEQCV17VigW6xyASXRaFv14WGKF4tMuc3KwFYCd+3phwhx+KfsjG0trRkjz7eQT089vISpYnvzODgEb80iUy9lSSnuCm1vrjoWMNhEmDaLpodvn3NXHrm+1fsvvYjquLgJprcVTTWD9N6Gj1SHhyNAMJTRiK+qc4yiiUrUo8N1xKx/Iunhu/Jat6amGAPIZC5i86ceRQ5jL6A2GMYNbzS2qRSm+pVUYtaDk8osmCQOIAo3InRlYHQ37CTA/ZsjHzocONrd0OG2okLCMziVvOSc58Y0fcQUc13+YL451bOEVxG+Yf66MuUazqV1czCpEKVD0UznIKYdPSf1n1CrK1H2sxa+G9QpR1VjFadm/wVA0ML9FCgw+YT06XuFMFXanWw+6eVswJfejnINlagZIqaUPfo2edpXgwhoXHMJzzqdALU8gFhf4P5rTs+7tmhlYXsufX5+fl+ct/Bay1ADuOnU3l+ffhp9MV1Z/efB/jWDDBRl1xYwdSEaw/1rELuJowD4jUQgF/l3eCRU+A7LttYWWgA8kBpeyiNdrb+DvAfDCOjoy2P/ct6w526a1lTuG9p+cHRefqiCkeIouZ6kZjCjKDv18Nukak/7zWvLsqFTo+27i74xOGUkwKJoIEMJu5Hi2JUfeOiKIa8CSuZP1OMcPN2xZyWBjB8z8ZPX7YABzx8XlFpwz84fvtM1UKAHtgNr13lR/gLGUvjohLIAXujKoa0vBeCxScOaKAWV02geGZlvrKsQ9QMcTg2hPR8lo/FTqQCbVb0yMsuRbvsp45cIaNgPFsl1UwkhlwQdr/3ONwVaBZYLhIC7DkS/J+X0Pmn314im9qEJoDXDI0FMr6VyUAG+CkRDqIFkt4moUgpZ9sbrphDO1oH+ejiPhvZehvwnmucxS9ikfX+2wywiySoDsEInPkHZFDLk/3ds8sU/gfdaydegIZgCkystRS3OAqqCe17UCoACalVi2pAtXueJaSxtFnEz8TxdzdfhWLr2FMeyZtEirjB10AOhB/gtcMsjp2trqRJmxZ+r5l/dqFznHtyvtCHPzZSbKc1vgvv0LnEl4OGNQiTpkLjcGKaStLQ7a/V4kiZC4T9ardIT7tHrXJFBBYGtlvQ6jD43a6YM25CMX6PTItXJKgSKrchk9crl3qQmQplegyYDctzlTEv9sXUDEMMD+Ub/zLV/Pkb5k+H83L1BXTuWnA1YWHGdNs0xo11B+Oyhv5hypAnmTfdz1IGd9ihaYRCVTjf4WJc4HaAaIReesDMtdKR46Fi/dYkZt4rDOXk69bxjgpbgwR2N1HPagcGNq4yNbj1Vh3DLYm5Fjhq7Ll7D8ek+r8PoAPupCPsgpndlGNAFDLReVPQuFFA3faWl2jxaEliYpJZrPxRx0Of0Tq6VKZHMZYAVh7u4GvbNf/+oL//04t//+BK/mI9xs2FjL9A5bwXFEYozC5L2tXgQ7/TqFUot21q2bhcbxIRBfGoq0WxRdFlC+ev/1Ds7ypcw5aTnTMUCYiO4l8GK71O3Q9vxUP5v1WuKRiap5UweLnyDQssQOIFQyp5qXM8m+AOvKcWPtPfoR3lyC351l/hYOSfsDFO1UFBugCN/d7FZ//jFwfSLADuQeSdrCtj4saLrNkDFMqREqd/eiHHysVsFmUWLmQbhtx8DCmq6NfLQrtBNapfuUxyyJvDIGf8nUGpMCGxFp3yf5Y/JofaoR1MDvNzsQOzAP5Q2Iz5YROJt01DywCwLnTM1IQBhiD8s3noA03+2utOwpY4atxzT0T88WakjGwg0KBJdiICGKGspnLIj74IG6e5JBMR+J7R8wFRseaaQrYBlKMPT9aFgNqV2F8gYLhTMCOn8SP/HF5rr1jL/pR1KyIWDKTdGwipqgWQTeXzY8lNy5SBTeGTXFlyRo3sqlkfRef1rabTIN11mSgiKQMtSNXzbdUeBRcklOR9FJ0pZzANXiQsGZlcf8BuAV+hmlf3Nh2cZK2FnouiulmuifNPas8cz37oBTFsrXPgxUcGXwEctfLfduB+RbFwskzfSSpBryB+uqo8Ma/fkVHF4xuqnBmXWTD80mLso7mAI76GUrXpcGT4xgoLMtPvcwbgyrw23heaW5SIaCMjHdC4Gn6XlTGHzAjTEEYhkYgAk71rIGxBtShq8g738onlUSQSOG2mkImQ4dV2ij5nuM1XTsATy5ygTS1QrozaIGqDYRsf83fWGtWsFujyKArIcyZYAcZANQToDVD+3XvLCzxschIAFxXwPA+IUF/+670Xmb4pKrv+UbmBUg56tpwGpVkuCeGM1RmwytPLqOWbpAh+G/AWSr1lvg5uB+rw+Nz+Sj0TbY2dJBXo/aOyF6U/QWBXUpWEgc76ePbDu+nqEAG/WNbYVcIJ73x+TTvg0XD983+Eo5XyhoaRvFgt3Kz+N+Ub+R9DUoHhNaoekz9lO840lV0fJmFwlp8vpHxUjQTr9UvUmTjFHx3z59R8I8D6dYHJydhkPQlJE875cT6/HcmtxpdECN77W1kzIHoj87Hf/8Wcpthh2gt5N8zwsc5v7nf9NB0VC6OmtfcDcpGsaY3Diy+vLtgA5AqvhHXLzUV03oHUU4txEvhiOpPI424TbI7/+EKLQKnSTU81fyI5LmcotKDNqNqr+OHhV+UTVWeGBzEjiAwGF+ugMb6cu6E+BOvjGqzbW189Smz05yE7cpaAkQjCstd3MEtF7MFRKqaAb7riGg392oW2sCquXtngLlRjz0pwa3kxtAr3bEjzarkoqCKUdJZ1aoVVqXI0aSvvmhxAr8X5DeQyRKNzW9EuRP7so7xpMHyHCLR0xlnJ9ZIICpp97Upzdb23Kv+ASMCeB6d+IMk1XqDTmf1Gn1nMxJGizCjoPwy/9jddYNZgYvvvmDsBdsvQImnSeLuYimNAmJ7IZvqOGCwTFxu4sIErYMRSwVdx54K1DZjbg8vFOvgsu0V0PO7U+fdRBtTut+WGWi63bD+1a6lKm7Tggn/1FzXgZZMYFZI7+qGCysR663XVZb/mW1tY5lGwzPYjRM7gRo0DhkI0WyKqjnq09IWDVEkJjiTAw/76ifAk7xJnXsBiT94iP1WD8FGspy2vJewxDoP26PgCDGXBS24n1xhulVG6Ee+izihflXfIVHn/SHrIeUawSK5fSMxHytmus8ZhKrKOHDrXlFnh6XBFrgtUMigX5vZfHXI1IamsMmyQcGrFxVZIuuL2c8sQDwgrGunfX0DcNgxau3INKWORk7VpdKSRRvM52pGD7XA71/ItxTXrV8oHM9kQx2VA851rl/Rr/qEFMA37gJVyxTkOs79n0B+mC14/G7WHOm3Q+fMJtaEomkXmT8ogTb4hoXHOnSejOBcqtMUhI7IL5EAwJ/7agZrFpmOSgoYOj5zIGTZFsCUnWpCoMCLysT8N5ZLSLLfKahG3QgnO8DQ56vVtdcIEvA3K3R7wQaeQFlsj7eZNMSOIBjwz/cLJfDie+Uwwb6hphuj0F12cC8AMkYuF5Px8FGpcoo7CGUiQLxtH/TzdjRW6Pl7zf5BCQYU02ceg8inRiiAqiQU9s1EFnFz3ZnNydbybunuv+o8v1YQ5eWu+TSRUi1tgRY7EKbuSMFpCuxTyqUyNHgcy12ez2X6wq3v4S/QIgL6QiMksiJ3AUY0A1RQCJL6pcH/3Doie+aF+VBHBT7PW3sGt7Ub3rd+10uYty7DPzaht0+q9aqZ5U58aVqsHw1mwc41n+QlC0JcqcVpW7oxd9CGYdt6C/U6ivqq4n/toBpHeyWd5YX13Zy1OxAzmg9fumHjiFMfP/h2Z++fn05LM+rEPil2fqqYxV3LMZugIyjKLA3S145rHe/pyAqr4R1O0NwrX3joombaVvrjSuYlFJg5W1GYVACYuqzPygaGECVGmYsSfFtis5Ye9QEOplwCE10v9gKLIw1I4XlMVjPGT60gZR/3KiZrbYGaaFAmgrvKQu8hc750EnydsXeCgsSQIvllWJGu3mIcWRXUH71hC/MoUIox3MpBBEkOYSPd5ZJHgiUC2m7sSu9vQeOkffgwxx7Yz8Oy49I5NsdVHw15KHiK9U3NjZpXYAdzNN9wJttiNYv7h/B7g0TcXXI9xgeFw+DlxMVN9JIHbVRpeoqnj/NCP2Vgm0PE/lxAQEBJtTbHHOx8J8kf7cPdm7FiMtEWk8hGgKmdSX1IiUTRzw4gxUTyoGEu2ycjE0amWewA7ZRPd/e71MeyYGZA6WJn1sLM7YGjjlZEND31FHcBDUFCUacHQa4l9kdLv1Xy0VoX0ip//wIW6ZHVqP3NUtoGg1Qdx4nKXF4jZTCkjGoUC4VEUSbkPXg0v6+rZS2lBsjilnrhSKPzvjsy+ZVPdAV6C26aNHXyMmira2CPZiD+LE7+TuJvdf6MoRX1vKtoQdNAMCnYgqRT1DZwBivwrQXGC0YFqpLB3Pmtq7LNHY4kRFDRrTw8pgxsZuefZSEjpkEi3tSz7n5dkNGRnK232soXUpw8mVYnhLH13exua9evysueAlm0S3xu7otSgCmRSgSORUIZ+IouBEowPSheNC3CLU4W3VgyK8vSijkK2i+GUU0AWdkCNQcxmzEwuuHfPiBAiLcyYT3UAcYHPY6yvwBHlyUE8R6W3ODjUplsehGjfad1o90q1vTFRGe+AqoWfxVLs/E+dEgngjEAiuMEfmRd5WiM7Lk5o3VU3uvqYNT+rDRm1BAEIwlGQpPCb8h78i9MVgsKvleoC17/2c8TjR+IqiVCZ85e8EeNmLIzyUNyfK/87GQ7VFLQNZHNNeJt+pjp1N0CfgZbKG4hH2um0i7ZS1+gZzrHYQ+G8D3HhAVIYsm0iDqsZqIWA+1QZBEInDbWec7rRSsfkSN+3TaecMJ3WA3/+Nk/8oejdGItSSnNaejhI4CyTf1qAhkLQnJiAf+aJgz4vvM+YOTPqSrNbKvX9gPm67f3fYRK6lmIkyzjh2BdlADpsMYk/upVt18QSJ3wiZWDqR8Ff079KGYyyzzbh3HWBqt3dKHKMELxg8HkIa3nU9ZlI6VBQ3/8uok5gDlddhyakhVqRskLF0kWHiFa7qhufMqOwPEEM04fFcTi1kIAGewqk9CWz3olzMRbXjofdcIP4kTbGl7j/E50HctSs037wv4JL7RUbQNtqd1C52SxyFKMDvCBBvQNXk5ILJwX1k2yrQV58t+znBCy2CGHAxu+/R8km1C9INhzr/EXtFHWOTRLBK++nj2tzxTBMFhY1dg4GxQDVKJSLqgXHrcbdMJWgefa+HyuV5EPSr4MAfY2tW/7znZF+LSG2jm3onACb4+3OgXjTa2wp3kIMHXfeZOd2DY4jsKxd1J9Qer2i50wlZD0vl+vJd49OrBEFAtPaQWP5rEU0f5r+G5ovloAPm3gZGwnNGnOZtpGtuCnJaY6xqCAJRYAGrA6JQjkR8svsY7yo4Fb4YkCkqS55IxLj3HpxxQ9xsNADCKH5JJGQkAhCodDnvy1Zib6Wt/0dKO2DF4tKao11KHDL6Izp03FccsuXwMxVXw7/Yg2VUlowLYQGau7fXQCFDX1ix2xMJef9irgpbd5MdazuWCOndEiVfg7URb3sw63M46Mi/mqDkYXu1O1vgltSLKOci/bthM49BmWf93fq0SbGUCXGcAzmNqqX9AnZ5RKPkVFFiV9RpKanmRR+tq01A+CP/YyT8GdeSa+ZrGsCvSzq8BwQLJmcNmS6m+xp+gkudRA+v30kWMnhrXsxPmY8ZA3hzTkiYoHyP/kZ6dpy4YXNePZ59Au/7esAUHxkNXAIVGHNY8IIc5xI753vsz9yS5T/mGbpj7nhbUnI0ARy69bPTgWBpoVD+nc3qoR9+vDQQ1/1A5pC8mPdXS1S2KC2f/P8X5XIkubI4InVhro60izV07HVZqiubTFO6OJnLJJx/wgwHd3Yeo8UdQugpyo95nT1WfEoAepOku4v6J0E2F0RlTwCTlaPaz6aR1RtZ1J6sWewAAgFQJ6H46iB6/TviydmPza8RPRb2dsnWNIv4QV0PCzlnNGDjgWUZXvk05MYVM575druFvJMKrKQ0QJq62O33T43dIZ/SmjGYzJ3/UbNYHwnIx7aDyzhvntizLpE1gFQJwan+th8dOMBGXL6lShRaeOIiDQOKkNnJNXfBpamWhmrjSj5Md194MD4SHdIQvp/6yichkosrEoAu1Cc8G61aGJPOnCgGqqvKYWO11fhXPlQ5UPofJRBAi41yHFp+Hng6VKG11MUi5PkHC6B7b5zyomN5tB2L0mj5ZjY45IDSRJ0XWQE5tN3oXi1m9k887bbpV2tjcxUEMHxk5nLGfycm12bbbtAnunF5xbdlnl8WXdIiNy2b5H+2sajOJCpxy3MrwN5GNCPo9JiiqH/GJBmd2ZO52y6G/lxqQ7S+OEVzZ6zohW2dBd9bB+dFlAwd4gC9+vsbdMeEz5zYe8qhcWonijMDdwg3oFx3uts/iGK7z3cWrmlA5NgWnAVV1Hm4Rh1On4xrndc1OArooBNhp/sDrWpcQO69F9Fe87El2oYEYkkwVXQm95f3RsrT84Z68peO/4M+/5B3bUQA/p2R+Fcx1AH0aLYCrLK3quNj/NiyLZtEYU7twBDjITP75dGAitLKigPhvE/+8snh0C3jlfnPRUV9qcfy69SOt0RdEsVIlJmygO9qEmFJHh4SHVkpSz9XsXnbPZzq59Rycb1fp9a0/H4NOrGeA/v2rTl7heQzDgnhMQeogvIeqYRYn0BQIAJ+nXC9+3sAIh6aIQPfU5R2CdeSn+9DXPltpjNP4yT2HaH1NJ2NDD/zQcZf5WYbQTLQrVnKyQ7waHCCaeM/Vke6WKOCkX68VCCELQwrwLjF8G5fdlVvt0IBOA7xUNUdJKopsMJ8kZdC3ED3P99KfQZcW64nMqGuLlw6VDkMuyIgawBqvqsRSky9OTmhSAt+lonqYIilmzIGah1O/deE8uIFZxtkoamrwId/pcwSZIetCnCViKIWGYAd4ps1p2h4kXE/FKVG5B/CjCF5Hz7a/4NANSfpwHk4T5tEeocgc7fiu0og6JsHGcGU/Ghq/U0wfnt/yUP5+5uevNKceSgGyhm7sKYIOYXOJJyWCipkQYZqGWJbdK+vM2hqR+Cx7Bsl2ndI4WJ7J6ZZ2W7s39EqJjnd3cXEnlrOkU1sjZkpzrWiW7A8HMmAAtiekH8Xhs8mA3hsFWpWgs4ZnxAmXohCarKOCdXQ4efUvky0s2B5NEor0+tE0VgAHMRj0nZIA+01KdWqvxSo8c0JDOS6sFWPMnb0TzEtUVvXJI1fcp7XTX7TGYnZDzpktbR/+hxMQHQdiNEAGkiXOqOzS9NUTWV2RqolUmpbt0dges0tTOKWTFJTuzvHNH50u5daz/u8AaJg4qsSwcBcoj+99pZ0g1mUDJAapWHadC7QD4lZiU/65MbTOqDB+oJuguCU02tGaj2fdFDHWzejNa2aAkHXaXabiJ7RZC+LS/LlUzOfSIYDiZcVZ7V/DZfYpnZ1apO87SHYB/uJiuwMDUT+pprK3uO9xvJQFXNkXmfBfbqtJ40v553RIgTu2bK9ZXaXj9IacX3qWvonAaiuUA+3mva3OST/VppZh8pkLyThTauJMdZFyREEVnPDCaenAoqgCvPxLvMHCY9Wn6s4BZva9KaIHmc8AAaDsF3sHa8QBjh6sl7xYky8gYQGe95HxLoFh/8kc76YqvR8ra5ufWvrS8liOn1cLZsBQ3KwBKLKOYk5MRB9fpIXqjnh95wC6cungq1VsRZWnjCPbG/42WlKELZy5WgaOwRly033RCPq5Qh7UeZLUalkrI8TuSNUvkftFMSC6Ancn4fgG5iPSrox9hAGwcA/U8U4XI5QiHWjO64rIsZXvpI8DA/FN74IXcmq1bvqXKxS5V4u1Z8AXcIckYb2+kjXuttx/6pvrTpN+YyJiL+Z+QOebeJwlmspo8/rm/AM6ro53TyZ06Nx63ERf5a2IWevbv2RHVlyRy7bdLAgbN3and7JJetSZ0p7R+QoM/0tVFQbPRhaxvlmFWbsa3uTX0GoAizfEIDvGF0U4XaISx+HWjk/9Ogn4K++jnbJeFnIyG5XsVgys4b7K43N6ggYttua1E9cFtktx84TAdjWIACBNeLNwdD5LUyVssF6UdQDPAaWN8g/+zjEAAwFKEZd1vP32brZvZ+DqFMlc16y2/vDZiURtneCV6P4jU4MG3cxo6tuIh5fK28iRzrB3DW6PtwLNeYv5fMYpeLzjOyrATEeJ/cm8V7CGGNk9PNZu9E3qgvptAqLlpvFx1YNv1Vz0RL5uoS5C8ONjihOn/NsNtxKhk0Pmc+QocHgKQpaTR0WCJayOX+SqZ+cD5gMdfEwfXQ4SbX1T7/wCRGtKQLTpexthtv7P2Efmi2XiHEwxxjjgOOk2HtPvW5qr7HSgEMTvNsqP95I7ykPmHrv29wrD/OmYovfcaOCFakUl/uoR6GRbgTpNpbfu3NQJFZ9ePN1Ja/wcT/18Q4L79LK0qN5WD2s3QgLI4wuVGdipuZ12ejjfHadLPttErC0lyPG0cvwkUiwjaB4LrCyKRC/hm/1qdg46uI+GIevrZwqysKtUebo/J8gwniB9xkipiPWFDDjsWoTsYpGGTu9v42knoR+V1rNeCUkV+Y21sdiCVwmaoXb96DVBx/jC4WryRcGAty6mWg+Qo8JNysbntuBctihspn/cw4uvV2HcZjYght9PQ/a36ieNYXlPGnripCmNyOBk0Ut94uKKVwTBFCSQk+HlexfsrkC5CxOyzjPaj5gH/CW+5fcKLT5/OWuuYiqVbm3h1/j8TyGvvyr1NKbZdLDs5oIFkIcYwBoGkj8H9F0OD0dZwU/1G6y7oHdNZmKiLcbQlZz38ZVpfg5lHX9Veb55CfrDH1DeDZuU+GIwTbo7Akktuq03UQzY7MVfhwNV6uE9MxF60KXoCtZX/HmIGmVLjfYOoQhBfnvHmeSgAjTLgmQKhYIqEGKRbi0QSWvnhIOE0US3r+gg0wGJQoEuX1iB3xiucwGY8ZvxSzvDBSq5XF571AsenLafLDY+mWy3JGwAw/SQg45OaX8/xF6A4AV1v2ySaUzCyVehZD54AhrkRbiDt1FTWtJLSy6RrV/5hee8Kdq4bXRbm+gB1vrOAuvvoXKihjBzBxZXNIZ1jXPiu+lX/UEFIllMmfggMhkrxsiHFwzSO79CZS5u7L6QZkkupxvj2HV/j9PqyQnvmbB3rrIkSn9mRh5O96TCh1Pj8Vrv4bp30bzwLgzY+HGdvBfSZ7ZA/XUTTq4jLnxSanFTxlKEXmEgB+hffmSF6Her+N1gMcAcARL5sk2OrDmmuWeRscLYKmK2OWXcbwwY2rNKGNHGvobsRuyG+ATYsVNOo5jO3Z6PaLYvt8Wiauw8W1FU0b4HSFkjh7Ptm5hGKNTXN9lKfxy35yC40W3Yg9UKweti8h7YWKMUrcVJzyOV276Ta/Z3bah+/4Vpiswsu+mWA3eykdCTOVJyo0EhQwwU0a4LdiXAdACyJi679wTrmYutPGWupIhRqc/VEwbpNnque8Jck29nWFZlenoojaxZVL1wwQkxlXT4MmB3Mh8WZDhSU1EZCHhYeqZJkuBC3JWe6favLgewpyehrokCtH9koHgkNUi9It7BVg02MkekPrSwzH7kiI1ykP1p4tqtiAxSCm0yaj7VpiyLEn9P/nUJVnDCNERIlV0pMHCEvVVKdIGvegXxFEvuBkj9Trn5iSuI7qRFAKj9IFxn7LSyFFf6+S+fMx04LZd382u7VaBYy5vOMkwWs4WMGvKzSPkpT7XLditAnTtAIe+ncMzFi1XSQjEClLA5W9pXLaJedbGNmS8zgvB+Ro+CZisBWl6yxGf27bdJrn/ll+mvu8pEj7MLI+7uGIj+IJYYNUHienKweY+f7IOYJsMyDfJQ5b/8N25Rc1fA5G5uAW4UiSUBLO/xpdxvP5JwVJn1AAzjtyBqfrKSVLQOSj+2r/nFEQ/MnXYEnhom3WEphAw9fKxVrzluNr5er5/FCdD08dI2W5rKarHicp9T09Aeb+dq7fa3dV1f6StQ7Ij8CaAgBsX2B8MX3tvZ0XNkI5Ast3DrV+iP/IZT7ptrkxFBXbU1oudLwgm3Vz9H/aAF/EMjq/PUi2fF3AYTw4vE0rJ6Eno9r3cPB3aGw9SLeoc4Cw/qxHKUYbq5YJ14FaGTI7iICHPzJuGp3/lkp9JEQ5uBm4qoInkIWu8A90DWH/QOkVu3cFtD4Oxc/RSr2769J/GbjhFSaHIj8xHUyUT/Hw9Mpj/hI5EIU/VOyrFKjIejxIEbsp4xRoqtpVaxynhEso8YEgXXiLWqy32BUOvieEJnAhYxJdhPrFfMXHa4GzyIAkwHxXdg0a8FiBlsn51QeUTwAQgr3yengmt++0ekv5NPDL+OQarE2vqQ0QmEi/hOr9cXODAiUylhIJ/oYjcNhimv3gbLLf71O0QYkueP0VZBZ3cVG06ZpsLk5TzC1DDWArS5yjeYJ1R7lGXaXJASFsUmBowEkOT4juN8M5+olil1mBPd8MONHze/F/8yD3BxPSBrvTsk9vfH1Ap45OsiGsOuj2p1mLd6xa7QLD21eWISn5OItHEYwXC9jDfDDmRd8ZGEIe01mEg6dXbMeV71I8j/ysSdbqpVPRg1/27jvHOVf4v6tYdsBOfNo3ZUasSRUAcoV1u+ashnmyqkmS9UkZhg5XtATOmtBUGi4WlBH7ZbNTZZRBTP7FK1U19u52K/OEFXuxEDlXo3zOduFRTB8sXSb7/hq4ABDiXsMzdK1F90n5SNaATXsEG6ELfzTPme/fuwVlAv2b5RuXfEhXYfrUHPhrYGNK6UPEk5EmLyDC0OPmodE83GAdOr3mb5j5UIqSChf1UKBdXIqWyBc0KJ3DTuM8EO5r8junLuU5TSFltkw8f+pSAAOf9oJfwhXZNbAPbxyP+5I3WgYOU4f/RQ7POMnBASnIkMjyb5NSiOIbaT+Njgvzla4hE14GSAEL3xTJ//Kww/T3Whx2uo1UY6JZJSrAfmzjToj41f+Dg/XEjF2KXZ1GvNu7rt+5KxNCmbCLOP83TiEbJ6hWkIf8tfbW1IOWRkaiA0Qp1kPGStlvWy8MErUgUgUow3ON6oud1NyYlqp3RyKSElFuBTQCjgz+8KlnljF7FGAuasq1ZZVBpAdbst7dcgmXTxjcR107dCyQxbMATqYDJ8zyvUbfhGHLehBxoZayvJmyhxt/uC1tTNtP/DSwLt/NpZW89myMKn9CpGLsSp44DkZgRRQRH7TgrWbDKjFaXSKevGoaxWee795oyUnrMTDhN2D1/pDW4j5SKvGkcaKap08lg/J9KC9e24VobuoifNJ3Uvw5/+5AloxlaMbmCHrxzReCm45UqvQ6ENFTJlDtVGRiXaOJW1XaMuR39RDsdRoUXbF+0O8el8QmkC7aiwhLlIx/+OGKlhTba8CYcjHUpR0r4ZaG33cMTqX6jPmR/j6i16ToLpUDBcrKnCBymj/zskYMWWaI30AccW7l7dn/IXz30MaBLg7roCng0j6zIxvWIg1QBS+vR9+swpGAe0lEVrNFFsFIWC5P1/LZzwJabMPQeqLLkvNqq3L0wftJryOPqrfe6LpluyUDCTG/nGw2kMKIOOZWQH09PfhHIJkRUW37KClqgXcyqmwt5KiVy0lJSrc29nbrS5rQOa9MRkBHrhEAdEVkyhMKVcNJ9+Mc0sLUQGW2iDNqHW90EO9DGXtPL/nTOI8Qmg5P7E1pTrxW48Hbx7NH97u3bOBVzsHbX8tnWoZs4s8XGjToVTwN8Jusj26/uAUgcsEOj5DyXfF/EfGDrr8Mm0Bapg4vGwvUnZ/5AN6oINY0p9ALCy9MOczkFHS9/oqwuNCGqll3R0Tfn4OSn3NSv6xvKywiy2fElu1HG+ZyCSU3C7cAdDGDgXxwjYZnYM7J644/NKfhKC9vLu/5I+3Jq0XyJYe0+zg0qSkV1Yn0T2PwYkl4NcfM1ZyXQZTK1KgVcsFUWguWAFzGpJTRMsYiufceyh7AnxoHSnV08FHgfMkaNpFtkAlcNXKUC4xbnLt25uGoGi+1mEff/9EoMjcabe3So3Cu2ET6oV44AF62ueTBjUnvtas8LanOJXLK/58cadnJ/bwknZZcswEYQE0Pbiq1zTkXILgYgkoWtXZuMGBAZ6fYaFdZRZeMKYrQnwDw7yj+mRKCBT0z1Y+US0HaAyjyRMz75I3yRH9Acdtl/CjA3JJG/+iVdXTRdG1dGVDaWoSRaQhVRg9Yegb6XjUI+0GeVVM73pXw2YGmIY/Gppz1LXdPRIsYvyhsEKeZLfyrqYZGtOz5uOIgVs47XKJxVANv1M/T6PjIgcwyJ8SefpvZdra3J3GPw0j82BWGIt7jcFsAmfSgdochpBzpCtEgHXy9bsAfWNaLSynRMLPGrrqOlxSd/HbD1crIBBX2MCUTVPNeWpqoR9786ggV03zs8wk+ulTLCVwUmjeMoUNxUzOIKC7AWaSJ87kmvOMUwovRQqf7k+37Lcs6lqt3/TCm5IM97O0P32eRifAKYAe3tt3qnZ+igwqGICj2By+w+8ZvdLwGaF0OO7ZGOi9D3KyM9maAbMXhsG3gI7zDZ/LqxummRzVyrVjqOw/uXAbVlKQ3vEZkLeIpfBmjw/SxoiuLejMknOkUlAzQi2ApxZUHFfzdIClYwWFAujL3n7RJYNpl7w6Y4tdrfsb7UHgHVPVaddbbfzVNwgoXmx3X9u0myKmxPxS17G/U8KSJZr7bwNsFeCrdLf3TiWNf8Cbz6y6NPN2nXmG1pnWtqtjp/h93b+lmK0bfmzOkF2X/IQJUubevhe0oeWNaN46p2VIrdEL4j3BARGp9nYtwmdbeaqWdMaLB7OnaJ9Xjbf4cn/yYJK1smv/20repSzNo6We29zTt5DO9ceyomLNvc3tptQe9UuC4DqiyyiKCA2Ri3smkD2eilxJkCWxpGteeJuwoD93V0a9F+rkfBKiwps/dB6RoLBLvWw+VAME7HeX34wBFIV+WkOPzcPIygf1gtjjuZpfegMtyyb40dAYUV5gVElCEOlOB3P6eH2OUH616HP6SLLfAuD8SujBJulNhEQHLtmmU9IktRN4eO+jy9eWBhl0r8pClDcGH3VRHJiq9uI9PYrvGWTCdoMXfpXaHl5ff2yZjIp1p4wH+wAu/9byQSnAd6FAnk0A5Y2liI9e6jNBgV2ynBszErKL4ZkhIvLLnwqB/u/RQ6eMqGH910atFcIQNYV7r49wJZWG6FPW7ZvEt0nDe9VMJH4/H07fva6Vr+4ZypTDE/IaSBDJYbyqGtgwXOcKQR0OR3j4RJrI1ZtsAZc2C+i+V5D+T1TbmHeQ+PoAOCwGcRzFrlEYgyAcGNMIulkBBs/V+T0LJLyY8sJ23+RUVG+vitm9qxlSVCkWOJkUhOlbcPnJWwEMH/W0/ab5QsFRdpdM+8FbqNP5r3FuDhgT+lQC6acBLTzY+CNYgCljEU1XID2GJAYpKJiqZTUMT41XFCu5mayJWDdau7YE1dWBfOcHaea1ug7PwnrmwsWdFYG8FDP/kVB9+3rg4BgmD7RuqMwYdiGRT4gLkqH+rjcmls+DZriRlPSZuz96cdvJkYNgVf1ZfRpcW/jAKasWHKxd35WZWDaeiS9zEaDC/076f4DOSZyuBmOkMO3ejg4ngQNELrkSd0Fa8ZZ0yKyAjbva1WBBj1VaJesYx90cwh/sCPS7G7LqiRQDpMFAdxhEN23Fgu3l+VDShG2KQt1Zf2Aqr1AebX2Yb2T6ype9XqC+C53NuYqbyBLzO48qnXrsuudlC4Sfdbf2mWJHwHPG8BkNKoqy2NBQ9klszzCXlMP98kKBAgONjBGeDXkukq/PN0BxDtyy406fwoE1rkAouFvw5hkJiFG3Hc24o2KjxuuHUcofsYk6m7d1LJzeaOkGI36WHCByIwZ28hlGfAlzgqbxFw2z3nFjBUtXD+6FhC42uj35yrBYALKOqnXW027FCQvZf7PfdlgCeO/WIzVqbKQDnov2sjCg/xvxRx3Znp62R2AF32JEKupfudZOkOA6CqAoWuO/e+AEKOr/zfTTKgSqAIJ6w9j3iDnqCw4sLQmW06GCN7D9gYdJ6hXpeTIMJwUCxYQ2ztkd4Hy/1a8FBOIAbVYPwB9O75Y+stkF8U/VqH/0UCX3O/afbhygE2KEIqwI2eE5fvhwcrOANnbsAaWF4BG49v6YrWZ1KGQFQb7fjBtb0rIU229Gn0GY3XAIA/km/FhkfUejxfeJ3m+tf18jLKRRAqWNPOXHBdL2wOtX599k8JB/VD+bz3jW2VQJar3o0080fH/Q1sGvgcKZlZHMwsmRJbH0BShT1smoSkdhy1GxjJ//hnISRrgxD85ebbNnQel5kNOspXAKiM6qe8PWlaGPoo6x4PDSSsnQxCDLKUtsEWGhNR4Rj6p3wXnuon6XLHdX6XVsTjVw2KGk1E7OV5gpzrr3kqpYGVKTSK/6cCXZbC3gI6OFTYG6wJd9fu030iXRMd6FGA0px2bqb6CLHrW/4MzcPnAxRwZKPpae1Mx5o+82rseNvolW31q3nqrLmYxUAhqwm1jYBihzRmu1vNeu0SHmMzDiKxqMTFALRmJZTltU0vI8BXiiflnl3wy+ZQ1bu65dev84wPi8vFvMzl2AST3zxiUTQhR9+0ytmbuYQV7n7IIACtoAJqWGuSGrf9VJkQz+42o9Eobl4VBrBPGtRmL7Tkq1RipZPXp++UqlIMnNR29nbBJXdISJ0IIgqXKL4WkUwkdfsXOener02k6yZijxPat4ohfe5P3DdE1W/U+CmvNeGvR6ARGdClx5JaHixf6+LRxPaRU5wDDsGhnzZRxHyxNn6jYyL313cbZeu+4K9zAwYWwFASijXa9D4FskBkf1+sphMFlgm/ckuCQ7DWne3VM/FdGpE52+Su140DE+Ra9vlEJO1dqeNahhYZxgvdPwEAwvejVDY1+Gw1LwN9yFmFCJq09BC1KE1rnXqRl7qkh0zInvFe60sT9F/GdSdyx8xxWvqIhILoi3PGDhLhoaB6Q2a/0xLObj8+ZOCw1KiglD/6p+zPCl1Ktrp1hfwY9QLxPwxWo+KWJzDJF4d15KtAHbYN0fupO4/zfU6qK5aygrHqydAqnZ2ZObprUz94QCyhYoHpDJUnjtTGNk2X8RZozfVp0dYiSnrNw5hYMpPDZ2mYirL+UklnbV94iD9erF7GNUf2yzcSd55f3v14k+lMsN83B5S3BI0emrFVBSEaH5eyOR17zW+ZlgIxp9a12Obyjs0yTu1mxzCx+q2GYV1f8uUGFLnmojAL8YPNAhE/cqOqLwkvpuTlti5ZPeNT0csKvT5dEtxtOk+Md4uAFT+fFvSX8b2kr+8xNo7OeCfGN+bZaS6k9tMQZyHr+2OO2CnYe/I8YLfADFTiUQVt5K2gZB0tbv5MkYVEGujrdvKZu43na/7nkBCcFEqhWFnP7knXPhLr0/WqPgLp1Vh7xS4M3dvkIScjh77mvwCgcLSs9LcG307uS8LCaG8BfBQwfIGZm9qS4M00F91P4n8zWULiI/+Sw26/5exzAh610yHfIiatSYdlJBGbAojVwSLLyKecfRU6Hv/QjFTiU0k4nYmeMXNXncVc/AIQkdmUR5r6BqMEXkYDPzN6AxxBnFVsinK1har9jxQXGsRQU8YxV7xOx7nD0kc3wfIVgByxhzkpQGe51ZZm/hyScb4ENYlCoOByiAulNcDnJMm2ZmomBGjzoax1nhGVzUHKLrDlBPH/wBi0iRQ2J4oldrBzjSh9iA7Fxxs+P/1nqbNo3B104KNzHOvWUX+1Zy4+ks3MgruGZol8Wb6pWUgTW5XCo4jup1TmZzrZM6G/89soHrrJRX6/EMzgsRq3+LYleLtPi+S0NlREXdFY0C/xOh7P0E4CsgxEwRI5rMt2VnFxVxOLWX2gvCJJU5L0Pf654TQUY0B+uK9ouw7qkDhbj3oLqeSB0btEkWPzWO2PolEfM7nmDjeuBmxhDCcyjPtjxLA9NMod0UaUwgkY0R4pf4BboT6FjjbMwdY+oZYlEceGX808o//1iY4AwwL+FTftGC/8MiiXv+AHDa9otpSyGyDWWg/GFvnl5dxELZ1eWG/ifE7wABb0LH9ZInI6+DijOBo4flPLPHl8Di8akNWPiA34cpmQ7cjpE8OIUkfEVYq+XYi0VskytM4bzU5COGdt+FGjIQ6lifkuHfV/15SqI6X7ajwhEoyrm5k/dvZxOJZFAekTV2lmg0pHfwsuJigt1oZPLdvwNhSnW4nz/3+yD9R/oVQ2ZOMuj2ZT8d65yjE/zBGvn3vTd3IqvzH3fBCkdl9Xr77aM/+LsBGSOxY3vDQYGHs1zykJH7juDi7YDxMo+s9MtcuzIqu6qd3zkQT7pYI6Nb7J+7Ti34csqi6LcWpqJeWZOhLLiuWaqiNawYoS9OxUnP0b1S9eFP8hrKwxnUSpZYZpBVHcWSZv8NgbLC6h5f4FHBIIwQGoyXmUWPnq6UxQcdt2oP/cx7YSFj+zJYoQARiRLjkOL6ZO9427rB9oeDM6oq9xqOT4HzvK57Fp3R4LWLC/Ekqp/VrfsHfNWpXmH8VL/pbX6yNf+NXKXTwberU16p5bJsl3/mV1u/PASs98NEB5VhVpHlKX3vjNJcfkvh2JPWv6u/5ERcrw0YsywzbbQdNCzScHHKrrBKaqrZXuiACohF2LT5iUbkXeMEj1jSdUB9weJ1RhasaYhIMy1GZ6NmRzDnjXXDHoX9amwT0+cBlpiNKK809FDZ+zthsA4gLENi4WVhBvwGTpufl9naQjzDI+fBkn1xS0JA2xj3kfo2O72qYMuXy1drLx9SL2FaCehZXT1rsRLbTzYZ2WbpqNnNZi+z+Q5FUzw4slODdtbIrgmk6nMAnegmBCYjVbSAhmg2ymZNBP4X8y5vK9+E8yvcBskVUfhAs6RVItKIGB4/8JrMTl78+0dcpurRQhj170mdPof9ME62VsDk0TNhKv9RujNHfXhDo3IT5WJh3iYewvc/doCm2TkTz4NX2gR1OF7/hRHPsNePPS4+1zvaVPt14oSbLSZeRvWX+AMHd2g8AKsOCECBw6CW0JpdncUCXJiPLV3O6B8ZtT7JwKcnuwVqzlYGyWDV8GHpsEbQvQP78W/UD3DXm3iERDMAHLd0Cey+f51sAOp3FE9CUXrwbKqJT+9VYs/taXGoDoAeCsvYageMtUDyO7QSpfOYwOZywpGVN/RA9ZwWiCUlna+cElPLyLOqqIF/UFA6XLufUgsw33t484ULBB/8cUdB4hUxnl3Q6ctHnog9Fhuikrqp8ezRkjuOhNnJSAe//LvhWInIfTEbcVKnFI4uSIDFl1Xb1W+Duq1+S6S5bLUcdT+8/193RWojsaQQTGzEDl99edPOE6n6NtY2ulVbxG6D2RQQU7YwCfhuEAMcx9KZ+ZJ46RudURjRhIrBZmhZQqQ3R9BS84hKNcT82Z4B3Q6+dlxqitCY4oSJGAwYSLqfaXNuAdJJA3XAsuxtHUg0d8dECfc+yWRydXMQz7YG/KCfYIS3QyhwZxu44hjtKICBG6rVg3GpSFMOWcllQr5f65IpIfhHAKy5lksdyKKkJ1RM1q8wUPd1whULj7j2rKfer59uv4t7hQ8dPqZYfUwAi2wxb/u8cbzLhw4QRKA/KLyfa+LDJbxGCCVFlEU149hKz6bmD7oprmkfkbRVAcKqW+s4b8D5T3B8i/cuWV/tVK3h5qoWGEl2oFmDxZh+Zz5egrTe9aaknXO3LL1rQmkoGMFJM01NMvNO3tfa64k7cS8VWECW3imxTPJpsPlf6FpNSfAFks9jlVSHU1nAMMsrRi7HSOWeuK1noxW5cH5hwtajTem/f1h0842QJkjX8eZNdwHGMRep+FM3+MpUoKf8pdzwGAWVe6TqCtQp8r28G5JuwRvJheq1L08tiE/hYewEw8+SM8iRV7RdNknuU6ZDitluvqEWNm4lDXS/T23qErTmL60ETzRJwNpaLwMrff6J7f3bpbBv98T2RJH44TNRFDTxiVPYgUzWA8Ayhk6wzmrfrQqxQh83SQNNyLOaFsdyBh+yZO8eELrIDqPZOSsAyWpzV0EG05KMVau6pZWsYKZToeFdgmvEudg+djO/IuE7MUse/+0uFXHnBhp7gsyG/dF3JJ6toN0Sa1vCB68m4ts3O5QjF384gzzgZtkWLR8hCSDCRMbgkyNb1EfqBF6390JUJMOYaKdMYYFBaX1B7a1+lcE1SIbRv385exH7S6myFrRLCIO6AZsTX9Qnc2cvOOBPrn0RsG6Fuep0h0eJSiqlf1p7HtRFgaXyF0vUPX5BlKE2ltSYfBWCMiLib+d0LzoNEXbUwoeDM4L64atbXYX1Z4tnCqX/l5RE0HeuV7CVHcBeR0m3kPKFtVF17J773UjWedCEDzcCWZHFjIATia5/nkXpKxj5HJfUdz5kG3Axl/9A3RsZ+gGuv2Nm7ZWGHcpwxjmaT29vGQCjvqbYkne53BP0QrACFqXLPp+K+jz6482y7HyLRkbgJbxsblvZ7qaUkXbJYgCDGg3huZXwYFXsa+qAHg0rKIbRh4HwByg/gC6gSgMJMuVByDV/JoaGUR8mcA/2gcqrSVe2xYqO79mDjayVPoKgZxOrgyQzGVplrqH/WKvdcOg1ubrVTW8jFt234sZmnf3DHs+GwfQ5pM3q3ypa6zI0xb1N3JhG8v+yci/ysCkbg1ne6jIX2B0pIsbIwxhZHPaOZXScI+4dl7Rntez0ad2v+7/zHYDZO1iFsEEEhU2jjtk8AczONT3fV6lR4LoS5f72oJJ8vuKcI39ibDYLXyCHgAVh+WsQwFXFdruVDvYJB4ou1eACvUZxESHuqtg2ur+yVn++fgt+SToCSYBIsBAM0u1KeayaZYi62mmsqHomLf5ILwllUnPWU3yK9+LiqpmI2Mbq49p5/J63aKmde3pVAMo8wSx0Q9fSMOKVyB0vIeU4YCCymEx7E+xEml0LEyUE1bcOc0rkOVY0QMpTw3M3GWMKTiKEt0m+/pxygsfZOoWD/XDmcFQ1It/wBY7SniPyNiHqJgNgRiputHE6NNCF/nS2WsZZmbguKfaioKLd1/DL83KvHLEfxyroOn0Pk8fp+yMMmbVUAeMBSLvFtgbOnjnGouopDNTdgUOitf/WYXl+yUqpio5RoYLX73Znd6s7Ie6dwmtE/4tkly4ImtrbFJIWE5yECv7QXXwgw9uur2qrORaiOtyRFwbCPkEb6f5GWsfWtGJz7N/gk0AKJ9Y+pOPHanStszWLkjLt9vxDGzuXTmDOXh40XQOyUvw93172brj7pImwuRMjfN0pyEAla11B4Xu9UJFcu9B2LBie2bAxfGCK+HqV/cV4RLNDGy18uvvQyQGevVh0CqmG/QzyqpnHr726cvWXUBAJOiDSPsP4A1c4qQv7lrE/AqDAPqV3YQzpqKgCDI930T2qrkofprJlApqY2XTzSiAwlfTzktlldVjvzyCMnAeB7r1dovsKDt5zGS/WhC1Az2UHyjPkVc45aN7YXDETKXvhwzu30QxG0/LD8XkS8/1a2z4ieqAUTE884FjnvqRj4KhSii0JPgyy6aO6+YIqbAg+aARdUdpX0jIq37lgZS77dZa8BqRR5cgiz47V3JvmawF3inQoQXNs1UrJkwmuvXFiyG0D/LnfhoSiLN+u0DhF/bxwKcHUM7JoQjt8mqV+LACG6MMgKFQUPJlZowOcsRbxnROYeUlBHlJOc++UOrXH5kh/9nAd6z41LZc5Qbgq7V/0BH9wAEgtZfkKcz/havV14X6TEuSZMNNF6MoLy5JbE9zDi63eesafH4pxz+KCQ0ye57j55V8qzklO8Eq5xqQjBATzYmSjiGGCdMWRoqj77RIHJjiihonMq9IED4d2ztRsNcs4WGVWpdV6nF2NJHN4S7UaW/gPmjpPkOHW+u/Tva52gH6lGnZJtps0ZlONfEzpCU8W6ycXbEQh3p36baEsXWqAC+lo2gncUx/+Kip3NEB0Q4zWmjRKPn0kH8tZDAFKMDN4a0bEqnfIT9Z3tKi6P8yZmy+xfElr+3QAJYuD2DNBf9VABRO6FeUBc0KETwkEz1p/FJmRswnC8w0k1Cc4J5ndgip1OGkk3smbjCtokPprPWnLtGTNy8T9dveIJu8m3bagZSno6O49c9TMzwXr/cZOa7VXa82WcFrZOfoioqG85GSDVyrlnKKlI2OhONeCVSxaFMs9tAAF3ryPDOgP8MK//viq6WT5t4z31+Su7SpPfWNgUA6n4SLwlyathhLg+f3HRT+9bpoo8CybtI9mbMsryQ3dZBHL7yShgKWvunSnykTzB14FT7cHtnuvN4IZdaEoqmZvjmDR8zusE0KtFvn5e1thhsKHiq90pG/BHMqtk/FqbgSQWQLoBAbAuc1Of/2g/CerQtEk3fYJBvcDOInyA0j1lGbQd1iCUA6B8nzSm192G9rinjVBEnJH9PgwCELW1qOKU8J1icQCCRqoRxlsiXFE2Bh6xkm8KhpwYBHTnLGdk/upVc+C1/DycJGoSU0EYpr3VT7obtNW5WOLWrphuSEMEBevKujFDiVF9mbZlCbpKUtp6J3wF4jcULOXCdSR08VIciBdgCSx4NTqn46oIJaMWDR12awCx+MWf/pI5Lj1Whq2gdfo/hfsKdX4HUCc41n9/Pq74CohaiZI83wofnDaCR7ZA8GCyWpDD93IO+U7oKD0V6/PcFoWJriVUC/CWAmpUG4bctSBstHiM648t7IJExv9Z1GCciwk+eIx4n2xIw8fTd+xqzvHpVv14wQZTbyxPt4D2U3EOSETET8fB4dY1wWO2ctBPGIZGkQOSVU8ExvE/xT4tZB2bulARX0HDcga++Iaf/kwojd6TsGCB3zSlh/2EPy226T5cSkezLiA9RLIupX5uHxtG5nL1jv+m7ja4AlIJtATMGYZPzx9hZzfq5zRYxzpoFQPgvuhUgJBUu9+uDhwvy7Jj58CLcGbohlBp5/fXKT9SB51kTzHABgxjDTjEsUgHcIbFBz0WkEmrNrKTQsCvyREiQJSkqgN5pgVCigdIvD0SWfjjiMa9Ar2FwnQ44C+7yp3FDvG9mxO6EYcCcf8YcP9/ivyh+ZjZtmvZ8HEUbGTM8QvxuiV+x/mbPj2i0Kf3hMDhc4xC9N3XM+cP/5NcEoZYDKCfsRL3g/SQQSTJUGgHf9VWIkSp81WPw5Bb+6oOne9h7wPB9DuG/0jjTYZuq6yxsFXS+lQFntvye+7VN25x5pkf9tUWruq7Sg/riVJOeDPlgadCD9KBUyaltFmZGzjE8BFZdcXiL1jXTIV0DQW3n4eSTfZ/Mfuy5CWFcv/e2x6RDC0gZXtvUyIZbzG3MIcBTRBPh1GqZq65TurjrsxATXReLr6mH4x9WmubYpokcW+JUZvb6D7MkU6uTDSzMFd4UR6A7YhsNlvayTfg0guq/psEmM5K9xGbV4x1dFr3ohKB4lctxMiPfnAG0zQL7Vyo1uxPc8m1Qxfu1fMbcuDjDM1GOrUWFDCyjgyfWaDfG4N4sSfeLuQ8+huyAM+svK/wAN66lXdTzp2PcJaiPWK/nifKKKxg6X6V8kXrNYNY4kG400QK6dUck4aXlpF9MeQhxacpLcjm4OxAghuEju2JGG4bgh16SlMRteC3oNWbuMWEPScy122FyVEdnn+KUxhlRzPzYQvFZRre0eKZsThhjy7RmCrmcxMAfqZenv25PDNl/gd0D2zsmSiyqsnhbCN01nsuhdhmQoELelZz9P5/+thwdwqVM7cBdLoqnvSYUYpD18oOdav1C24Z06gNjwQdtwta7E8Nq/44aH/H4oBM/+YcY59aFDufWIXJwzWASrJwmpyZKqK3OQXre3g2IkaUSijkVbKpQCpEPtUegiWEUoB9/k91M8XIxsMbvg+3LjHexEVIUoKJaqzLM0lAsYkmWyXa5Yn+xR/m6zMAL+B6dnE96AFSUld0ACtKMWYfuZfI4Cw3lYJBrqM5nUu16tLccNaBQdRnrTpJIvbzBWoQlfTrD13VGvxwmq5MFGev2gG7KG303zXRbZXcZW7vRpGz8Cw0bKY+ltXOLIxwQxcAlfk7XzZNe524AealvSANxH/NGaGltPXZJ3wAStQDKqHDd+bzU/bfi6IQ34DIsfELTyVWAETZZ/8MM0LAI8UA+glCyIbmLENFldWVEcsKG1KYq8BlM2wlMrMjYrY96oTFWACtUHszIpX6K4ku/7QKZWT5KDI71f44MFambNRIil5ld9OqWDGk7Q/lh8H51MH2PonmRQnu4RMGEQq8OdKhLCbSzyqTRE9HMx5PeRqb5Zu+55ilIvj1kexs+1no5XW8UT1QAnCjqhwm4vCfADNRulJB7suXWOpxllMeEu9gKwA4i98iCE8SUTRW8JfdXRr1b/6b9e5Xub9VuQmQAIfsubHssPZnMtDtPFLB8D/QkAFjEjxqtxbaOg+GpaQCr9ByyeDbbqftRMTg1h5nSasejxL585hkNfX0h//3OGqu7eM+75NkVh5vmDvETZxAKSXU5tca2oqQqBJom9Cnb5foy7dMzP9ldkMTN7WM72T6mk/2jFhsn8aE20NGYIG8Qk8iBrS7RPlsUTtZAEdU8sPB3IA9xmUJrUo2B0a5BEoKxE4nJN1y8rkxtno+ictI89Su/4IZxRcRr3xiFRDa/33YwOpZC/djBvHNf7TGvFOXBYIX846akKgbVT6rr5lxyg4UqtHQkqqJjSclS6iReniNuNLrTPVl0sps4P3rYcfj6ICxmSgrwW3rNGq2yWt+FdwqpGt2Q/HiYlltc+qRMrgUR3k9vBbEoaMQkDCccuVta7bAgbJMYAHoVFJozf4DvbpEaQAfhAhix4rdnGxKuvFfNV7ZDeZ28PFn9wjT4WhpjNMiAzgJbmGKDipyWGU99LPy7VdHrDJwe6JCx0FNC+VPDDdjBrJq25RCZ2j8+4O8ZQ21dP8nWxTq4fNlEcYAirgyCESJXqx6f8uhwuQRJ/43x0oolr7XUDLIT6lD4C5WXvaljWdZhsOBIU2aUxWG94vTUuTl+9jwOdjg//jawxvkpGbaqZY6+MM/5lwucBYD3amKmwmWA/DTOEhSFI6akvAM7e7iZlmdV8aEYcQ61RQDEFUQIqtSjUN/hM6WIAK8ORQwCAA75GxvbwoEQcr4PAGh1NPkDbj5N3wmsZudHs+ANC2ANQ13OjGqdkdh5mjYBrvqL7uEZvIQx59eTGab9oWkmm0SjgZoedh28CCFRqBKLMnBcK+M731KuZPV0XL0f6R7HQMG3SieT0b4AEQ8Iqt8o0ghxjgCgNNmCqCExiZ0ivVeusw/GXkylZveqEhzoz/LY8LP+KTnftZQF4365GK7zye3zKFAc/OYH5V1BuYz+am9OayxEIE8GReFKRmjnPi29m6vVWb1IAEkrMrhRzAd0B98hrOfhEOdVgwHRrEaEwujSt1IvS4m9t9lfZ013Phls/Q7tzvsCuiHhnA6HexaOvi9oAFQcO/Efetl6z5locCHFAR9dnJBXE40r/W0Byu289fy8uPzdHm019oZ81A025IkUaSpcDkIAL+QCqGE2AEdzuhk/3JNIXLcsZ1kJOT90eYYaruM40XE/ABoJaJhPIPP3oDAVYgn35NkSgqvElnQBkPRf2cBOAkYlD6ZaaPqXAbIl/lblms59iqCUbO71ENI/HyL236QfDD/jj87AAtH/fLjjG7XXsKFZNoqem7H+WbqgtiV+tP8RzpQmG6ZxAAoiABSK1SrPBWe7cnC2RgyFkPEI85Bbqg+m65jFEbUWf6QoBHVDXCkU92nBjgYVBslySqS5jiK4UhODdoKPp2NAkOrXg4w1QTqtTVHM8LeMDgmSBgfyJxZRGDzq2nKL8BK4g75EplEp9aTcio1AY+QQIwg1tdkAtLucebWWMRQR2y2qZy3yFubbXz4j8TRlJU6WgDLxh6RVzAFXjnz21MDZDE/ikNhhAEPyNw3XcTLtVmQlL4ABvgAIAYIC34OUCC05k72fwJKXSH2fjyKkXo/3A0pDVt1Fe5xhZPGVItW2dsC3xfa83ugipNXw2FPLKOe/vhjzeRXD2+Jjojn9lsdJbBzKcHaCPWvXVX/FnVbry8aTFBL7CbIaN6c1YwNH2wC9oU20vRVPBlf4imHKmzm5KygFDwaE18lIJdlnz9yrBYwHQj4fbv4A4RPGNwnYLX8DXBV9BMvxizJOKGa3TtPhKPI1DRkREtHoySAA5Zgn80cU8uDVaBokMfYdnLt5ZwBPBEy+JEDbPKg0SLWYgvmP/VCzI2XW1lI3MmggMyJm1CatcOCEjtU1x+GfnGSTJcdV0pvmMyvZH+CSUgqAj/8augcLqflDkvyqqySiYw+DBNHc9DcinHuDHvSPH1iT3cP0tGU7Nnhf4mwy8mUsNebrKLDn8ROI3nINnN5aAq4zrfSfdIemCYOXx5+TvPreB/8bR+viawL7jvQYrsMSvT48jW2jCZWANQckMTSVPiaqosnXZuHwEDrvNWJrd6Pxw6nM0nMEwmlcGGGNqbWzaQFzi6AAADLmOXo00FWsfoEiM8zcQuFsdSgPz1uxGI/wkjSkYBtPOUxQAZHby1QHymovCV3WtiTOWKjq2XbCsJFFb1YEzjcH8ZVvnU2xW6XjKZSx3j5NKpYwuPmkXiMyNvj65FYSK65EIQ/2koOv8K5ckPavsgvxSJdFG+SnlQu4vrHQJSdPQ6tzRz7yI4JaVX3c8ObbCHsToltGcA42WgsXSLitjjRJYQuXidA423QL/9AY9fWgfo5HndceD8GRdzOSuLRJIsJdjnoUACJHlHM2o2pfIFH+YnoHsDEiFX3k4VE8uWGdmlXZnPEEycqObEh9IpHI4LRoOF7YKWgx9eaH6IVOZXKZJ53QBRzEOoP0GiXXB4sXkAeD7u6w7x2PgYNxQGxswO5wQbQ7oDSPMiDx/g7hUGy9weAYZNTkHfIjCHAHrSVTd003+fGkfgywuQsjVkElKNW/ojHM+bvjtCye5LmE/VLJblVr00zXmYowWACkogU4U/ZCeS0XDLGLHaVkaHVWPrZNESM6vuLM3HbQAzjZTazXIXXGeau19Q2UTqfZZYWOdNBaSnV8GK2pYvsAtAu3aD457iog0Glbmtf4ATh+8DXRGbS/lwlMCFYKRdpXarmrCw7teFgmFlQN4s1EKbmSPRLYfTiM5NcQ/I/MHDFDBv9oedPCz6JaZvv6GFM04sWcFqYpTb3p5g4rFkaKAAAAKkNIs0DSE5u0MruJrw6DCgZQQqAaEOewIhwgQDya1Eer5fugjfr4t+cAAAA=";
function np({ message: e, animated: t }) {
  const n = b.useRef(null), r = b.useRef(null);
  return b.useLayoutEffect(() => {
    const l = n.current;
    return ep(l, l.querySelector("canvas"), t, !0);
  }, [t]), b.useLayoutEffect(() => {
    const l = n.current, u = r.current, o = matchMedia("(prefers-reduced-motion: reduce)");
    let i = 0;
    function s() {
      clearTimeout(i), u.textContent = e, l.removeAttribute("data-speaking"), l.dispatchEvent(new Event("sundi-stop"));
    }
    if (!t || o.matches || !Intl.Segmenter) {
      s();
      return;
    }
    const c = Array.from(
      new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(e),
      (p) => p.segment
    );
    let h = 0;
    function m() {
      if (h >= c.length) {
        s();
        return;
      }
      const p = c[h++];
      u.append(p), i = window.setTimeout(m, /[,.!?。！？]/.test(p) ? 145 : p === " " ? 78 : 36);
    }
    return u.textContent = "", l.setAttribute("data-speaking", ""), l.dispatchEvent(new Event("sundi-wave")), m(), o.addEventListener("change", s), u.parentElement.addEventListener("click", s), () => {
      var p;
      clearTimeout(i), o.removeEventListener("change", s), (p = u.parentElement) == null || p.removeEventListener("click", s);
    };
  }, [e, t]), /* @__PURE__ */ O.jsxs("div", { className: "se-speech", children: [
    /* @__PURE__ */ O.jsxs("span", { ref: n, "aria-hidden": "true", children: [
      /* @__PURE__ */ O.jsx("img", { src: tp, alt: "" }),
      /* @__PURE__ */ O.jsx("canvas", {})
    ] }),
    /* @__PURE__ */ O.jsxs("p", { children: [
      /* @__PURE__ */ O.jsx("span", { children: e }),
      /* @__PURE__ */ O.jsx("span", { ref: r, "aria-hidden": "true" })
    ] })
  ] });
}
const rp = { th: "ถัดไป", en: "Next", zh: "下一步" }, lp = {
  later: { th: "ไว้ครั้งหน้า", en: "Next session", zh: "下次再说" },
  hide: { th: "ไม่เตือนหน้านี้อีก", en: "Stop reminders here", zh: "此页不再提示" },
  invite: {
    th: "ลองเดินดูหน้านี้กับซันดีไหม?",
    en: "Explore this page with SunDi?",
    zh: "要跟随 SunDi 浏览此页吗？"
  },
  back: { th: "ย้อนกลับ", en: "Back", zh: "上一步" },
  next: rp,
  finish: { th: "เสร็จสิ้น", en: "Finish", zh: "完成" },
  skip: { th: "พักไว้ก่อน", en: "Pause", zh: "暂停" },
  unavailable: {
    th: "ส่วนนี้ยังไม่แสดงบนหน้าจอ",
    en: "This section is not visible.",
    zh: "此部分暂不可见。"
  }
};
function up(e) {
  const t = [];
  let n = "", r = 0, l = 0;
  for (const u of e)
    u === "(" ? r++ : u === ")" ? r = Math.max(0, r - 1) : u === "[" ? l++ : u === "]" && (l = Math.max(0, l - 1)), u === "," && !r && !l ? (n.trim() && t.push(n.trim()), n = "") : n += u;
  return n.trim() && t.push(n.trim()), t;
}
function Jl(e) {
  for (const t of up(e)) {
    const n = Array.from(document.querySelectorAll(t)).find(
      (r) => r.getClientRects().length && r.offsetWidth
    );
    if (n) return n;
  }
}
function ls() {
  var t;
  const e = (t = document.querySelector(".topbar, body > header")) == null ? void 0 : t.getBoundingClientRect();
  return e && e.top <= 4 && e.bottom > 0 && e.bottom < 96 ? Math.ceil(e.bottom) + 8 : 12;
}
function op({
  storageKey: e,
  animated: t = !0,
  custom: n
}) {
  const r = bd(lp), { id: l, title: u, resume: o, replay: i, steps: s } = n, c = `${e}.${l}.1`, [h, m] = b.useState(() => Er.getItem(c)), [p, g] = b.useState(() => !!rs.getItem(c));
  function A(E) {
    g(!0);
    try {
      (E ? Er : rs).setItem(E ? c + ".hide" : c, "1");
    } catch {
    }
  }
  const w = !h && !p && !Er.getItem(c + ".hide"), [z, f] = b.useState(-1), [a, d] = b.useState(!1), v = b.useRef(null), C = b.useRef(null), k = b.useRef(null), S = z >= 0, T = s.findIndex(([E]) => E === h);
  function R(E) {
    const K = E === s.length ? "done" : s[E][0];
    try {
      Er.setItem(c, K);
    } catch {
    }
    m(K), f(E === s.length ? -1 : E);
  }
  return b.useLayoutEffect(() => {
    const E = v.current;
    if (!S || !E) return;
    const K = window.scrollY;
    E.showModal();
    const j = (B) => {
      B.target instanceof Element && B.target.closest(".se-tour-panel") || B.preventDefault();
    };
    return E.addEventListener("wheel", j, { passive: !1 }), E.addEventListener("touchmove", j, { passive: !1 }), () => {
      E.removeEventListener("wheel", j), E.removeEventListener("touchmove", j), E.close(), window.scrollTo({ top: K, behavior: "instant" });
    };
  }, [S]), b.useLayoutEffect(() => {
    var Ht, x;
    if (!S) return;
    let E = 0, K = 0;
    const j = () => {
      const L = Jl(s[z][1]), P = C.current, D = k.current;
      if (!L || !P || !D) {
        d(!0);
        return;
      }
      const W = ls();
      D.removeAttribute("data-top");
      const ce = L.getBoundingClientRect(), ve = D.getBoundingClientRect().top - 12, ut = Math.max(W, ce.top), fe = Math.max(0, Math.min(ve, ce.bottom) - ut);
      let Ie = ut, Cl = fe, Vo = W, Uo = ve;
      if (ce.bottom > ve && (fe < ce.height * 0.5 || fe < 120)) {
        D.setAttribute("data-top", "");
        const Zo = D.getBoundingClientRect().bottom + 12, Qo = Math.max(Zo, ce.top), Xo = Math.max(0, Math.min(innerHeight - 12, ce.bottom) - Qo);
        Xo > fe + 8 ? (Ie = Qo, Cl = Xo, Vo = Zo, Uo = innerHeight - 12) : D.removeAttribute("data-top");
      }
      const Ho = Math.max(4, ce.left - 3), Wo = Math.min(innerWidth - 4, ce.right + 3) - Ho, Go = Math.max(4, Vo - 3, Ie - 3), Bo = Math.min(innerHeight - 4, Uo + 3, Ie + Cl + 3) - Go;
      d(Cl < 16 || Wo < 16 || Bo < 16), Object.assign(P.style, { top: Go + "px", left: Ho + "px", width: Wo + "px", height: Bo + "px" });
    }, B = () => {
      const L = Jl(s[z][1]), P = k.current;
      if (!L || !P) {
        d(!0);
        return;
      }
      const D = ls();
      P.removeAttribute("data-top");
      const W = L.getBoundingClientRect(), ce = P.getBoundingClientRect().top - 12, ve = Math.max(0, ce - D), ut = Math.min(W.height, ve), fe = W.top - (D + (ve - ut) / 2);
      if (Math.abs(fe) > 1 && window.scrollBy({ top: fe, behavior: "instant" }), j(), P.hasAttribute("data-top")) {
        const Ie = L.getBoundingClientRect().top - (P.getBoundingClientRect().bottom + 12);
        Ie < 0 && (window.scrollBy({ top: Ie, behavior: "instant" }), j());
      }
    }, J = () => {
      cancelAnimationFrame(E), E = requestAnimationFrame(j);
    }, Se = new ResizeObserver(J), Re = Jl(s[z][1]);
    return Re && Se.observe(Re), k.current && Se.observe(k.current), window.addEventListener("resize", J), window.addEventListener("scroll", J, { passive: !0 }), (Ht = window.visualViewport) == null || Ht.addEventListener("resize", J), (x = window.visualViewport) == null || x.addEventListener("scroll", J), B(), E = requestAnimationFrame(j), K = window.setTimeout(j, 140), () => {
      var L, P;
      Se.disconnect(), cancelAnimationFrame(E), clearTimeout(K), window.removeEventListener("resize", J), window.removeEventListener("scroll", J), (L = window.visualViewport) == null || L.removeEventListener("resize", J), (P = window.visualViewport) == null || P.removeEventListener("scroll", J);
    };
  }, [S, z, s]), b.useEffect(() => {
    if (!S) return;
    const E = () => f(-1);
    return window.addEventListener("hashchange", E), () => window.removeEventListener("hashchange", E);
  }, [S]), /* @__PURE__ */ O.jsxs(O.Fragment, { children: [
    /* @__PURE__ */ O.jsxs("div", { className: "se-offer", role: "group", "aria-label": u, children: [
      w && /* @__PURE__ */ O.jsx("strong", { children: r("invite") }),
      /* @__PURE__ */ O.jsx(
        "button",
        {
          type: "button",
          className: "btn se-tour-open",
          "data-tour-id": l,
          onClick: () => R(T < 0 ? 0 : T),
          children: T >= 0 ? o : h === "done" ? i : u
        }
      ),
      w && /* @__PURE__ */ O.jsxs(O.Fragment, { children: [
        /* @__PURE__ */ O.jsx("button", { className: "btn", type: "button", "data-defer": "later", onClick: () => A(!1), children: r("later") }),
        /* @__PURE__ */ O.jsx("button", { className: "btn", type: "button", "data-defer": "hide", onClick: () => A(!0), children: r("hide") })
      ] })
    ] }),
    S && gc.createPortal(
      /* @__PURE__ */ O.jsxs(
        "dialog",
        {
          className: "se-tour",
          ref: v,
          "aria-label": u,
          onCancel: (E) => {
            E.preventDefault(), f(-1);
          },
          onKeyDown: (E) => E.stopPropagation(),
          children: [
            /* @__PURE__ */ O.jsx("div", { className: "se-tour-mask", ref: C, "data-target": s[z][0], hidden: a }),
            /* @__PURE__ */ O.jsxs("section", { className: "se-tour-panel", ref: k, children: [
              /* @__PURE__ */ O.jsxs("div", { "aria-live": "polite", children: [
                /* @__PURE__ */ O.jsxs("strong", { children: [
                  "SunDi · ",
                  z + 1,
                  " / ",
                  s.length
                ] }),
                /* @__PURE__ */ O.jsx("progress", { "aria-label": u, max: s.length, value: z + 1 }),
                /* @__PURE__ */ O.jsx(np, { animated: t, message: a ? r("unavailable") : s[z][2] })
              ] }),
              /* @__PURE__ */ O.jsxs("div", { className: "se-tour-controls", children: [
                /* @__PURE__ */ O.jsx("button", { type: "button", "data-walk": "skip", onClick: () => f(-1), children: r("skip") }),
                /* @__PURE__ */ O.jsx("button", { type: "button", "data-walk": "prev", disabled: z === 0, onClick: () => R(z - 1), children: r("back") }),
                /* @__PURE__ */ O.jsx("button", { type: "button", "data-walk": "next", onClick: () => R(z + 1), children: r(z === s.length - 1 ? "finish" : "next") })
              ] })
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
const ip = {
  id: "dashboard",
  title: "พาชมภาพรวม",
  resume: "ชมภาพรวมต่อ",
  replay: "ชมภาพรวมอีกครั้ง",
  steps: [
    ["overview", '.d3-hero, .module-intro[data-module="overview"]', "เช็กวันที่สรุปข้อมูลก่อนอ่านตัวเลขของพอร์ต"],
    ["due", ".installment-queue, .daily > article:first-child", "ดูงวดค้างและงวดใกล้ถึงกำหนด ตรวจยอดรับจริงก่อนบันทึก"],
    ["totals", ".d3 .kpi-strip, .kpis", "แยกเงินต้นคงค้างออกจากเงินที่รับเข้าแล้ว"],
    ["chart", ".d3-chart, .cash[data-range-card]", "ดูช่วงเวลาของกราฟก่อนเปรียบเทียบเงินเข้า เงินออก และยอดสุทธิ"]
  ]
}, sp = {
  id: "contracts",
  title: "พาชมทะเบียนสัญญา",
  resume: "ชมทะเบียนสัญญาต่อ",
  replay: "ชมทะเบียนสัญญาอีกครั้ง",
  steps: [
    ["types", ".loan-type-switch, .contract-tabs", "เริ่มจากดูประเภทสัญญาที่เลือกอยู่ เงินกู้และขายฝากแยกดูได้ที่นี่"],
    ["figures", ".loans-kpis, .lending-kpis", "อ่านชื่อและหน่วยบนการ์ดก่อนเทียบจำนวนสัญญากับยอดเงิน"],
    ["lookup", ".card:has(.loan-registry-heading) .search, .records .field-search", "ค้นหาด้วยเลขสัญญา แล้วตรวจตัวกรองสถานะหากไม่พบรายการ"]
  ]
};
let us = null, Gt;
function kc() {
  const e = document.querySelector("#sundi-tour-entry");
  e !== us && (us = e, Gt == null || Gt.unmount(), Gt = void 0, e && (Gt = Ac(e), Gt.render(
    /* @__PURE__ */ O.jsx(
      op,
      {
        custom: e.hasAttribute("data-loans") ? sp : ip,
        storageKey: "sundi.review.dashboard." + e.dataset.demo
      }
    )
  )));
}
new MutationObserver(kc).observe(document.querySelector("#app"), { childList: !0, subtree: !0 });
kc();
