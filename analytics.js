// Freelancer Finance Lookup — basic analytics (sessions + Amazon outbound clicks)
// Provider: GoatCounter (free, no cookies, supports custom events).
// TO ACTIVATE: register at goatcounter.com, create a site, put its code below
// (e.g. "freelancerfinance" for freelancerfinance.goatcounter.com), redeploy.
// While GOATCOUNTER_CODE is empty this file is a no-op: no requests, no errors.
(function () {
  var GOATCOUNTER_CODE = "freelancerfinance"; // <-- fill after registration

  if (!GOATCOUNTER_CODE) return;

  // Pageview / session counting
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
  document.head.appendChild(s);

  // Amazon outbound click events: event path "amazon-click/<page>/<asin-or-slug>"
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/(^|\.)amazon\.[a-z.]+/i.test(href) && href.indexOf("amzn.to") === -1) return;
    var asin = (href.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i) || [])[1] || "unknown";
    var page = location.pathname.split("/").pop() || "index.html";
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({
        path: "amazon-click/" + page + "/" + asin,
        title: "Amazon outbound click",
        event: true
      });
    }
  });
})();
