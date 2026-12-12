/**
 * Synevra UltraLift — Interactive UI Behaviors & Analytics Events
 */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var navToggle = document.getElementById('nav-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  // Sticky header elevation on scroll
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation drawer
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.classList.toggle('is-open', !expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
      });
    });
  }

  // Accessible FAQ accordion
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    var panel = item.querySelector('.faq-answer');
    if (!btn || !panel) return;

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close sibling items for clean reading
      faqItems.forEach(function (other) {
        if (other !== item) {
          var otherBtn = other.querySelector('.faq-question');
          var otherPanel = other.querySelector('.faq-answer');
          other.classList.remove('is-open');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.setAttribute('hidden', '');
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('is-open', !isOpen);
      if (isOpen) {
        panel.setAttribute('hidden', '');
      } else {
        panel.removeAttribute('hidden');
      }
    });
  });

  // Track outbound ClickBank affiliate CTA clicks with GA4 when available
  var ctaLinks = document.querySelectorAll('a[data-cta]');
  ctaLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'affiliate_cta_click', {
          cta_location: link.getAttribute('data-cta') || 'unknown',
          link_url: link.href
        });
      }
    });
  });

  // Contact page inquiry handler (static confirmation)
  var contactForm = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameInput = document.getElementById('contact-name');
      var senderName = nameInput && nameInput.value ? nameInput.value.trim() : 'there';
      formStatus.textContent =
        'Thank you, ' +
        senderName +
        '. Your inquiry has been noted. For immediate order, billing, or refund support, please contact support@us-synevraaultralift.com or ClickBank Customer Service.';
      contactForm.reset();
    });
  }
})();
