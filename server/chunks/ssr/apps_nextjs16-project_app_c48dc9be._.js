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
    n && ((e._debugIds || (e._debugIds = {}))[n] = "8e6781c9-a60c-ae5e-02e9-19b38825be41");
  } catch (e) {}
})();
module.exports = [
  34657,
  (a) => {
    a.v("/_next/static/media/favicon.0b3bf435.ico");
  },
  10707,
  (a) => {
    "use strict";
    let b = { src: a.i(34657).default, width: 256, height: 256 };
    a.s(["default", 0, b]);
  },
];

//# debugId=8e6781c9-a60c-ae5e-02e9-19b38825be41
//# sourceMappingURL=apps_nextjs16-project_app_c48dc9be._.js.map
