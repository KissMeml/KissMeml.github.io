(function () {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // 版本和下载地址以服务端为准，避免官网写死后忘记同步。
  fetch("https://mantle.kissme.vip/v1/console/update", { cache: "no-store" })
    .then(function (res) { return res.ok ? res.json() : null; })
    .then(function (body) {
      var data = body && body.data;
      if (!data) return;
      var version = document.getElementById("version");
      if (version && data.version_name) version.textContent = data.version_name;
      if (data.apk_url) {
        document.querySelectorAll('a[href*="/v1/console/latest.apk"]').forEach(function (a) {
          a.setAttribute("href", data.apk_url);
        });
      }
    })
    .catch(function () {});

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach(function (el) { observer.observe(el); });
})();
