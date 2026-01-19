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
    n && ((e._debugIds || (e._debugIds = {}))[n] = "21ef5fb3-e437-6a2d-39f9-fdb41fea9328");
  } catch (e) {}
})();
module.exports = [
  70581,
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
        status: 401,
        message: "You're not authorized to access this page.",
      });
    }
    ("function" == typeof c.default || ("object" == typeof c.default && null !== c.default)) &&
      void 0 === c.default.__esModule &&
      (Object.defineProperty(c.default, "__esModule", { value: !0 }),
      Object.assign(c.default, c),
      (b.exports = c.default));
  },
];

//# debugId=21ef5fb3-e437-6a2d-39f9-fdb41fea9328
//# sourceMappingURL=44e9a_next_dist_client_components_builtin_unauthorized_e8c4b71a.js.map
