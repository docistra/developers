// Runs on every page (Mintlify includes every .js file in the repo).
//
// 1. Loads Docistra Sans through the FontFace API with its full weight range
//    (100-900) and marks <html> once it's ready, so headings and bold text use
//    the real weights instead of synthesized ones.
// 2. Opens links that leave the docs (Docistra's app, WhatsApp support) in a
//    new tab, so a developer never loses their place in the reference.
(function () {
  var FONT_URL = "/fonts/DocistraSansBody.woff2";
  var root = document.documentElement;

  function markReady() {
    root.classList.add("docistra-font-ready");
  }

  try {
    if ("fonts" in document && typeof FontFace === "function") {
      var face = new FontFace("DocistraSans", "url(" + FONT_URL + ") format('woff2')", {
        weight: "100 900",
        style: "normal",
        display: "swap",
      });
      face
        .load()
        .then(function (loaded) {
          document.fonts.add(loaded);
          markReady();
        })
        .catch(markReady);
    } else {
      markReady();
    }
  } catch (e) {
    markReady();
  }

  function isExternal(a) {
    try {
      var url = new URL(a.href, location.href);
      return url.host !== location.host && /^https?:$/.test(url.protocol);
    } catch (e) {
      return false;
    }
  }

  document.addEventListener(
    "click",
    function (event) {
      var a = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      if (!a || a.target || !isExternal(a)) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      window.open(a.href, "_blank", "noopener,noreferrer");
    },
    true
  );
})();
