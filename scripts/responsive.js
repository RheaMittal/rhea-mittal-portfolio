/* Mobile menu: locks the page behind it, closes with Escape or a link tap,
   keeps focus inside, and adds the Contact link that desktop shows in the bar. */
(function () {
  var menu = document.getElementById('navMobile');
  var burger = document.getElementById('navBurger');
  var closeBtn = document.getElementById('navMobileClose');
  if (!menu || !burger || !closeBtn) return;

  var cta = document.querySelector('nav .nav-cta');
  if (cta && !menu.querySelector('a[href^="mailto:"]')) {
    var contact = document.createElement('a');
    contact.href = cta.getAttribute('href');
    contact.textContent = 'Contact';
    menu.appendChild(contact);
  }
  var here = location.pathname.split('/').pop();
  menu.querySelectorAll('a').forEach(function (a) {
    if (here && a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'Menu');
  burger.setAttribute('aria-controls', 'navMobile');
  burger.setAttribute('aria-expanded', 'false');

  /* Each page already toggles .open, so follow the class instead of the buttons */
  var wasOpen = false;
  new MutationObserver(function () {
    var open = menu.classList.contains('open');
    if (open === wasOpen) return;
    wasOpen = open;
    document.documentElement.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    (open ? closeBtn : burger).focus({ preventScroll: true });
  }).observe(menu, { attributes: true, attributeFilter: ['class'] });

  function close() { menu.classList.remove('open'); }
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', function (e) {
    if (!wasOpen) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    var items = [closeBtn].concat(Array.from(menu.querySelectorAll('a')));
    var i = items.indexOf(document.activeElement);
    e.preventDefault();
    items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length].focus();
  });
  /* Turning a tablet sideways can pass 900px, where the menu no longer applies */
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) close(); });
})();
