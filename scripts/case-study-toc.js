/* Sticky TOC active-state for case study pages */
(function () {
  var links = document.querySelectorAll('#csToc a[data-toc], #csTocMobile a[data-toc]');
  if (!links.length) return;

  var ids = [];
  links.forEach(function (a) {
    var id = a.getAttribute('data-toc');
    if (id && ids.indexOf(id) === -1) ids.push(id);
  });
  var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if (!sections.length) return;

  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-toc') === id);
    });
  }

  function updateFromScroll() {
    var marker = 140;
    var current = sections[0].id;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= marker) current = sections[i].id;
    }
    setActive(current);
  }

  window.addEventListener('scroll', updateFromScroll, { passive: true });
  window.addEventListener('resize', updateFromScroll);
  updateFromScroll();
})();
