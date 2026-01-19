!(function () {
  try {
    var e =
        "undefined" != typeof globalThis
          ? globalThis
          : "undefined" != typeof global
            ? global
            : "undefined" != typeof window
              ? window
              : "undefined" != typeof self
                ? self
                : {},
      n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "c19a0d0c-de05-303b-5a59-2e764f62d19e");
  } catch (e) {}
})();
module.exports = [
  28170,
  (a, b, c) => {
    "use strict";
    (Object.defineProperty(c, "__esModule", { value: !0 }),
      Object.defineProperty(c, "default", {
        enumerable: !0,
        get: function () {
          return f;
        },
      }));
    let d = a.r(85497),
      e = a.r(17651);
    function f() {
      return (0, d.jsx)(e.HTTPAccessErrorFallback, {
        status: 403,
        message: "This page could not be accessed.",
      });
    }
    ("function" == typeof c.default || ("object" == typeof c.default && null !== c.default)) &&
      void 0 === c.default.__esModule &&
      (Object.defineProperty(c.default, "__esModule", { value: !0 }),
      Object.assign(c.default, c),
      (b.exports = c.default));
  },
];

//# debugId=c19a0d0c-de05-303b-5a59-2e764f62d19e
//# sourceMappingURL=44e9a_next_dist_client_components_builtin_forbidden_26b140d2.js.map
