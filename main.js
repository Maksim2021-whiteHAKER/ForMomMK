/* main.js — мобильное меню, плавный скролл, год, появление секций */

(function () {
  'use strict';

  /* ---------- Текущий год в подвале ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Мобильное меню (гамбургер) ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  function closeMenu() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Открыть меню');
  }

  function openMenu() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Закрыть меню');
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Закрытие меню при клике по пункту навигации
    var navLinks = mainNav.querySelectorAll('a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', closeMenu);
    }

    // Закрытие по клавише Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    // Закрытие при клике вне меню
    document.addEventListener('click', function (event) {
      var target = event.target;
      if (
        mainNav.classList.contains('open') &&
        !mainNav.contains(target) &&
        !navToggle.contains(target)
      ) {
        closeMenu();
      }
    });
  }

  /* ---------- Плавный скролл по якорям ---------- */
  // Работает даже в браузерах без CSS scroll-behavior.
  var anchorLinks = document.querySelectorAll('a[href^="#"]');

  for (var j = 0; j < anchorLinks.length; j++) {
    anchorLinks[j].addEventListener('click', function (event) {
      var hash = this.getAttribute('href');
      if (hash === '#') return;

      var target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Обновляем хэш без прыжка страницы
      if (history.replaceState) {
        history.replaceState(null, '', hash);
      }
    });
  }

  /* ---------- Появление секций при прокрутке ---------- */
  var prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  var revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    // Без анимации: показываем всё сразу
    for (var k = 0; k < revealEls.length; k++) {
      revealEls[k].classList.add('visible');
    }
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        for (var m = 0; m < entries.length; m++) {
          if (entries[m].isIntersecting) {
            entries[m].target.classList.add('visible');
            observer.unobserve(entries[m].target);
          }
        }
      },
      { threshold: 0.12 }
    );

    for (var n = 0; n < revealEls.length; n++) {
      observer.observe(revealEls[n]);
    }
  }
})();