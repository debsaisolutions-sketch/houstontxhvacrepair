(function () {
  var name = window.SITE_CONFIG && window.SITE_CONFIG.providerName;
  if (!name) return;
  document.querySelectorAll("[data-provider-name]").forEach(function (el) {
    el.textContent = name;
  });
})();
