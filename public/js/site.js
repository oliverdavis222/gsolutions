/* Header, mobile navigation, service directory, question topics and section reveals. */
(function () {
  'use strict';
  var root = document.documentElement;

  // Keep the main destinations available as the page moves between tones.
  var header = document.getElementById('site-header');
  var toneSections = Array.prototype.slice.call(
    document.querySelectorAll('main [data-tone], footer[data-tone]')
  );
  var directory = document.querySelector('[data-directory]');
  var directoryLinks = directory ? Array.from(directory.querySelectorAll('a[href^="#"]'), function (link) {
    return { link: link, target: document.getElementById(link.hash.slice(1)) };
  }) : [];
  var currentService;
  var ticking = false;

  function updateHeader() {
    ticking = false;
    if (!header) return;
    var y = window.scrollY;
    var probe = header.offsetHeight / 2;
    var tone;
    for (var i = 0; i < toneSections.length; i++) {
      var r = toneSections[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) tone = toneSections[i].getAttribute('data-tone');
    }
    if (tone) header.setAttribute('data-tone', tone);
    header.classList.toggle('is-scrolled', y > 8);
    if (directory) {
      var line = header.offsetHeight + directory.querySelector('summary').offsetHeight + 20;
      var selected;
      directoryLinks.forEach(function (item) {
        if (item.target && item.target.getBoundingClientRect().top <= line) selected = item.link;
      });
      if (selected !== currentService) {
        if (currentService) currentService.removeAttribute('aria-current');
        if (selected) selected.setAttribute('aria-current', 'location');
        directory.querySelector('[data-location]').textContent = selected ? selected.textContent : '';
        currentService = selected;
      }
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateHeader); }
  }, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();

  // ---- Mobile menu ----
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    if (root.classList.contains('menu-open') === open) return;
    root.classList.toggle('menu-open', open);
    document.querySelector('main').inert = open;
    document.querySelector('footer').inert = open;
    if (open) menu.querySelector('a').focus({ preventScroll: true });
    else toggle.focus({ preventScroll: true });
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      var label = toggle.querySelector('.sr-only');
      if (label) label.textContent = open ? 'Close menu' : 'Menu';
    }
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (!root.classList.contains('menu-open')) return;
    if (e.key === 'Escape') setMenu(false);
    if (e.key !== 'Tab') return;
    var first = header.querySelector('.logo');
    var last = menu.querySelector('.mobile-menu__foot a');
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  var mq = window.matchMedia('(min-width: 961px)');
  var onMq = function (e) { if (e.matches) setMenu(false); };
  if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);

  // ---- Reveal on scroll ----
  var revealables = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Native disclosure and hash links also work without JavaScript.
  if (directory) {
    var summary = directory.querySelector('summary');
    function openDirectory() {
      directory.open = true;
      summary.focus({ preventScroll: true });
    }
    document.querySelectorAll('a[href="#service-directory"]').forEach(function (a) {
      a.addEventListener('click', openDirectory);
    });
    if (location.hash === '#service-directory') openDirectory();
    directoryLinks.forEach(function (item) {
      item.link.addEventListener('click', function () {
        directory.open = false;
        if (item.target) {
          item.target.setAttribute('tabindex', '-1');
          item.target.focus({ preventScroll: true });
        }
      });
    });
    document.addEventListener('pointerdown', function (event) {
      if (directory.open && !directory.contains(event.target)) directory.open = false;
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && directory.open) {
        directory.open = false;
        summary.focus({ preventScroll: true });
      }
    });
    directory.addEventListener('focusout', function (event) {
      if (event.relatedTarget && !directory.contains(event.relatedTarget)) directory.open = false;
    });
  }

  var questions = document.querySelector('[data-questions]');
  if (questions) {
    var topics = questions.querySelector('.question-topics');
    var choices = Array.from(topics.querySelectorAll('button'));
    function showTopic(button) {
      choices.forEach(function (choice) {
        var selected = choice === button;
        choice.setAttribute('aria-pressed', String(selected));
        document.getElementById(choice.getAttribute('aria-controls')).hidden = !selected;
      });
    }
    choices.forEach(function (button) { button.addEventListener('click', function () { showTopic(button); }); });
    topics.hidden = false;
    questions.setAttribute('data-filtered', '');
    showTopic(choices[0]);
  }
})();
