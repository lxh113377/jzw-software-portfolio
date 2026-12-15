(function () {
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    if (bar) bar.style.width = p + '%';
    syncNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var targets = document.querySelectorAll('.hero-left, .portrait, section');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  var h1 = document.querySelector('h1');
  if (h1) {
    (function revealChars(root) {
      var idx = 0;
      function walk(node) {
        if (node.nodeType === 3) {
          var txt = node.nodeValue;
          var frag = document.createDocumentFragment();
          for (var k = 0; k < txt.length; k++) {
            var ch = txt.charAt(k);
            if (ch === ' ' || ch === '\n') { frag.appendChild(document.createTextNode(ch)); continue; }
            var sp = document.createElement('span');
            sp.className = 'ch';
            sp.style.animationDelay = (idx * 30) + 'ms';
            sp.textContent = ch;
            frag.appendChild(sp);
            idx++;
          }
          node.parentNode.replaceChild(frag, node);
          return;
        }
        if (node.nodeType === 1) {
          var kids = Array.prototype.slice.call(node.childNodes);
          for (var j = 0; j < kids.length; j++) walk(kids[j]);
        }
      }
      walk(root);
    })(h1);
  }

  var glow = document.getElementById('glow');
  window.addEventListener('mousemove', function (e) {
    if (!glow) return;
    glow.style.opacity = '0.9';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });

  var links = [].slice.call(document.querySelectorAll('.top nav a'));
  var map = {};
  links.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var el = document.getElementById(id);
    if (el) map[id] = { el: el, a: a };
  });
  function syncNav() {
    if (!links.length) return;
    var y = window.scrollY + window.innerHeight * 0.3, cur = null;
    Object.keys(map).forEach(function (id) { if (map[id].el.offsetTop <= y) cur = id; });
    links.forEach(function (a) { a.classList.toggle('on', a === (cur && map[cur].a)); });
  }
  window.addEventListener('resize', syncNav, { passive: true });
})();