(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // timecode ticker in the pipeline strip
  var tc = document.getElementById('timecode');
  if (tc && !reduce) {
    var frames = 0, fps = 25;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    setInterval(function () {
      frames++;
      var f = frames % fps;
      var s = Math.floor(frames / fps);
      tc.textContent = '00:' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(f);
    }, 1000 / fps);
  }

  // topbar solid on scroll
  var bar = document.getElementById('topbar');
  if (bar) {
    var onScroll = function () {
      if (window.scrollY > 24) { bar.classList.add('solid'); }
      else { bar.classList.remove('solid'); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
