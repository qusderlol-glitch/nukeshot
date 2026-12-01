// Scroll effects: reveal sections, parallax phone + background, screenshot strip, progress bar.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.18 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  var top = document.querySelector(".top");
  var bar = document.querySelector(".progress");
  var phone = document.querySelector("[data-parallax]");
  var strip = document.querySelector("[data-strip]");
  var blobs = document.querySelectorAll(".bg i");
  var ticking = false;

  function frame() {
    ticking = false;
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    top.classList.toggle("scrolled", y > 10);
    bar.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    if (reduce) return;
    if (phone && y < innerHeight * 1.2) phone.style.transform = "translateY(" + (y * 0.18) + "px) rotate(" + (-3 + y * 0.012) + "deg)";
    blobs.forEach(function (b, i) {
      var k = (i % 2 ? -1 : 1) * (0.06 + i * 0.02);
      b.style.transform = "translate(" + (y * k * 0.6) + "px," + (y * k) + "px)";
    });
    if (strip) {
      var r = strip.parentElement.getBoundingClientRect();
      var p = (innerHeight - r.top) / (innerHeight + r.height); // 0..1 while the strip crosses the screen
      var max = strip.scrollWidth - strip.parentElement.clientWidth;
      strip.style.transform = "translateX(" + (-Math.max(0, Math.min(1, p)) * max) + "px)";
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  frame();

  var qr = document.getElementById("qr");
  if (qr) {
    try { new QRCode(qr, { text: location.href.split("#")[0], width: 132, height: 132 }); }
    catch (e) { qr.parentElement.style.display = "none"; }
  }
})();
