// Motion for every page. The site is complete without this file.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Drag to compare (works with mouse, touch and arrow keys)
  var boxes = document.querySelectorAll('.compare');
  function setX(box, v) { box.style.setProperty('--x', v + '%'); }
  boxes.forEach(function (box) {
    var range = box.querySelector('input');
    range.addEventListener('input', function () { setX(box, range.value); });
  });

  if (calm || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');

  // Reveal sections once as they arrive
  var seen = new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      if (!i.isIntersecting) return;
      i.target.classList.add('in');
      seen.unobserve(i.target);
      var box = i.target.querySelector('.compare');
      if (box) sweep(box);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.show, .anim, .route').forEach(function (el) { seen.observe(el); });

  // Slide the comparison once so people see that it moves
  function sweep(box) {
    var range = box.querySelector('input'), start = performance.now(), touched = false;
    range.addEventListener('pointerdown', function () { touched = true; }, { once: true });
    range.addEventListener('keydown', function () { touched = true; }, { once: true });
    (function step(now) {
      if (touched) return;
      var t = Math.min(1, Math.max(0, (now - start) / 1800));
      var v = 50 + 34 * Math.sin(t * Math.PI * 2) * (1 - t * 0.4);
      range.value = t === 1 ? 50 : v; setX(box, range.value);
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }

  // Hero phone: search, results, climb to the top, booking
  var stage = document.querySelector('.phone-stage');
  if (!stage) return;
  var text = stage.querySelector('.ph-search span'), words = text.textContent;
  var rows = stage.querySelectorAll('.ph-result'), again = document.querySelector('.replay');
  var timers = [];
  function phase(n) { stage.classList.remove('s0', 's1', 's2', 's3', 's4'); stage.classList.add('s' + n); }
  function play() {
    timers.forEach(clearTimeout); timers = [];
    stage.style.setProperty('--first', rows[0].offsetHeight + 'px');
    stage.style.setProperty('--second', rows[1].offsetHeight + 'px');
    stage.classList.add('seq', 'jump'); phase(0); text.textContent = '';
    void stage.offsetWidth; stage.classList.remove('jump');
    for (let i = 1; i <= words.length; i++) timers.push(setTimeout(function () { text.textContent = words.slice(0, i); }, 350 + i * 65));
    [[1, 1500], [2, 2300], [3, 3400], [4, 3650]].forEach(function (p) { timers.push(setTimeout(phase, p[1], p[0])); });
  }
  again.hidden = false;
  again.addEventListener('click', play);
  play();
})();
