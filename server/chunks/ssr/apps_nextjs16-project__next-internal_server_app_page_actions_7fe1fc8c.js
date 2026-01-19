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
    n && ((e._debugIds || (e._debugIds = {}))[n] = "d5ac9f6f-88e4-fd90-ccac-6694f96b224b");
  } catch (e) {}
})();
module.exports = [
  32007,
  (a) => {
    "use strict";
    a.s([]);
  },
];

//# debugId=d5ac9f6f-88e4-fd90-ccac-6694f96b224b
//# sourceMappingURL=apps_nextjs16-project__next-internal_server_app_page_actions_7fe1fc8c.js.map
