// Amira Hussein, portfolio. No dependencies.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Reveal blocks as they come into view. Without JavaScript everything is visible.
  var targets = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reduce) {
    for (var i = 0; i < targets.length; i++) targets[i].classList.add('in');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    for (var j = 0; j < targets.length; j++) io.observe(targets[j]);

    // Fail safe: nothing stays hidden. Link previews, screenshot tools and any
    // browser where the observer never fires still get the full page.
    var revealAll = function () {
      for (var k = 0; k < targets.length; k++) targets[k].classList.add('in');
    };
    window.setTimeout(revealAll, 900);
    window.addEventListener('beforeprint', revealAll);
  }

  // Close the phone menu after a jump.
  var menu = document.querySelector('.nav-menu');
  if (menu) {
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) menu.removeAttribute('open');
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
