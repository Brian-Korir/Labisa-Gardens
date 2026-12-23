/* ==========================================================================
   Labisa Gardens — shared behaviour
   No dependencies. Every feature is progressive and respects reduced motion.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(selector, context) { return (context || doc).querySelector(selector); }
  function $$(selector, context) { return Array.prototype.slice.call((context || doc).querySelectorAll(selector)); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isValidEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim()); }

  /* ------------------------------------------------------------------------
     Current year in footer
     ------------------------------------------------------------------------ */
  $$('.js-year').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ------------------------------------------------------------------------
     Header scroll state + back-to-top
     ------------------------------------------------------------------------ */
  var header = $('#siteHeader');
  var toTop = $('.to-top');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || doc.documentElement.scrollTop || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 620);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  var navToggle = $('.nav-toggle');
  var siteNav = $('#siteNav');

  function setNav(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && header) {
    navToggle.addEventListener('click', function () {
      setNav(!header.classList.contains('nav-open'));
    });

    if (siteNav) {
      $$('a', siteNav).forEach(function (link) {
        link.addEventListener('click', function () { setNav(false); });
      });
    }

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        setNav(false);
        navToggle.focus();
      }
    });

    doc.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setNav(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) setNav(false);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  var revealEls = $$('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ------------------------------------------------------------------------
     Animated stat counters
     ------------------------------------------------------------------------ */
  var counters = $$('[data-count]');

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (!isFinite(target)) return;

    if (reduceMotion) {
      el.textContent = target.toFixed(decimals);
      return;
    }

    var duration = 1500;
    var startTime = null;

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) {
      el.textContent = '0';
      counterObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Testimonial slider
     ------------------------------------------------------------------------ */
  var slider = $('[data-slider]');
  if (slider) {
    var slides = $$('.slide', slider);
    var dotsWrap = $('.slider__dots', slider);
    var prevBtn = $('.slider__btn--prev', slider);
    var nextBtn = $('.slider__btn--next', slider);
    var current = 0;
    var timer = null;
    var INTERVAL = 7000;

    if (slides.length) {
      slides.forEach(function (slide, i) {
        var dot = doc.createElement('button');
        dot.type = 'button';
        dot.className = 'slider__dot';
        dot.setAttribute('aria-label', 'Show testimonial ' + (i + 1) + ' of ' + slides.length);
        dot.addEventListener('click', function () { goTo(i); restart(); });
        if (dotsWrap) dotsWrap.appendChild(dot);
      });

      var dots = dotsWrap ? $$('.slider__dot', dotsWrap) : [];

      var goTo = function (i) {
        current = (i + slides.length) % slides.length;
        slides.forEach(function (slide, idx) {
          var active = idx === current;
          slide.classList.toggle('is-active', active);
          slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        dots.forEach(function (dot, idx) {
          var active = idx === current;
          dot.classList.toggle('is-active', active);
          if (active) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      };

      var stop = function () {
        if (timer) { window.clearInterval(timer); timer = null; }
      };

      var start = function () {
        if (reduceMotion) return;
        stop();
        timer = window.setInterval(function () { goTo(current + 1); }, INTERVAL);
      };

      var restart = function () { stop(); start(); };

      if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); restart(); });
      if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); restart(); });

      slider.addEventListener('mouseenter', stop);
      slider.addEventListener('mouseleave', start);
      slider.addEventListener('focusin', stop);
      slider.addEventListener('focusout', function (e) {
        if (!slider.contains(e.relatedTarget)) start();
      });
      doc.addEventListener('visibilitychange', function () {
        if (doc.hidden) stop();
        else start();
      });

      goTo(0);
      start();
    }
  }

  /* ------------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------------ */
  var faqItems = $$('.faq__item');
  faqItems.forEach(function (item) {
    var button = $('.faq__q', item);
    var panel = $('.faq__a', item);
    if (!button || !panel) return;

    button.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      faqItems.forEach(function (other) {
        if (other !== item && other.classList.contains('is-open')) {
          other.classList.remove('is-open');
          var otherBtn = $('.faq__q', other);
          var otherPanel = $('.faq__a', other);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.style.height = '0px';
        }
      });

      if (isOpen) {
        item.classList.remove('is-open');
        button.setAttribute('aria-expanded', 'false');
        panel.style.height = '0px';
      } else {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
        panel.style.height = panel.scrollHeight + 'px';
      }
    });
  });

  window.addEventListener('resize', function () {
    $$('.faq__item.is-open .faq__a').forEach(function (panel) {
      panel.style.height = panel.scrollHeight + 'px';
    });
  });

  /* ------------------------------------------------------------------------
     Gallery filter + lightbox
     ------------------------------------------------------------------------ */
  var galleryGrid = $('#galleryGrid');
  var galleryItems = galleryGrid ? $$('.gallery-item', galleryGrid) : [];
  var filterBtns = $$('.filter-btn');
  var galleryCount = $('#galleryCount');
  var galleryEmpty = $('#galleryEmpty');

  function applyFilter(category) {
    var shown = 0;
    galleryItems.forEach(function (item) {
      var show = category === 'all' || item.getAttribute('data-cat') === category;
      item.classList.toggle('is-hidden', !show);
      if (show) shown += 1;
    });
    filterBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (galleryCount) {
      galleryCount.textContent = 'Showing ' + shown + ' of ' + galleryItems.length + ' moments';
    }
    if (galleryEmpty) galleryEmpty.hidden = shown !== 0;
  }

  if (filterBtns.length && galleryGrid) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    var initialFilter = 'all';
    try {
      var filterParam = (new URLSearchParams(window.location.search).get('filter') || '').toLowerCase();
      var hasFilter = filterBtns.some(function (btn) { return btn.getAttribute('data-filter') === filterParam; });
      if (hasFilter) initialFilter = filterParam;
    } catch (err) { /* ignore */ }
    applyFilter(initialFilter);
  }

  var lightbox = $('#lightbox');
  if (lightbox && galleryItems.length) {
    var lbImg = $('#lbImg');
    var lbCat = $('#lbCat');
    var lbTitle = $('#lbTitle');
    var lbCounter = $('#lbCounter');
    var lbClose = $('[data-lb-close]', lightbox);
    var lbPrev = $('[data-lb-prev]', lightbox);
    var lbNext = $('[data-lb-next]', lightbox);
    var visibleItems = [];
    var lbIndex = 0;
    var lastFocused = null;

    lbImg.addEventListener('load', function () { lbImg.classList.add('is-loaded'); });

    var collectVisible = function () {
      visibleItems = galleryItems.filter(function (item) {
        return !item.classList.contains('is-hidden');
      });
    };

    var renderLightbox = function () {
      var item = visibleItems[lbIndex];
      if (!item) return;

      lbImg.classList.remove('is-loaded');
      lbImg.src = item.getAttribute('data-full');
      lbImg.alt = item.getAttribute('data-alt') || '';
      if (lbImg.complete) lbImg.classList.add('is-loaded');
      lbCat.textContent = item.getAttribute('data-category') || '';
      lbTitle.textContent = item.getAttribute('data-title') || '';
      lbCounter.textContent = (lbIndex + 1) + ' / ' + visibleItems.length;

      // Gently preload the neighbours for snappy navigation.
      if (visibleItems.length > 1) {
        [lbIndex - 1, lbIndex + 1].forEach(function (i) {
          var neighbour = visibleItems[(i + visibleItems.length) % visibleItems.length];
          if (neighbour) {
            var pre = new Image();
            pre.src = neighbour.getAttribute('data-full');
          }
        });
      }
    };

    var openLightbox = function (item) {
      collectVisible();
      lbIndex = Math.max(0, visibleItems.indexOf(item));
      if (!visibleItems.length) return;

      lastFocused = doc.activeElement;
      lightbox.hidden = false;
      doc.body.classList.add('no-scroll');
      renderLightbox();
      window.requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
      lbClose.focus({ preventScroll: true });
    };

    var closeLightbox = function () {
      if (lightbox.hidden) return;
      lightbox.classList.remove('is-open');
      doc.body.classList.remove('no-scroll');
      window.setTimeout(function () {
        lightbox.hidden = true;
        lbImg.removeAttribute('src');
        lbImg.classList.remove('is-loaded');
      }, reduceMotion ? 0 : 300);
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus({ preventScroll: true });
    };

    var stepLightbox = function (direction) {
      if (!visibleItems.length) return;
      lbIndex = (lbIndex + direction + visibleItems.length) % visibleItems.length;
      renderLightbox();
    };

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () { openLightbox(item); });
    });

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    lbNext.addEventListener('click', function () { stepLightbox(1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox__stage')) closeLightbox();
    });

    doc.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'Tab') {
        var focusables = [lbClose, lbPrev, lbNext];
        var idx = focusables.indexOf(doc.activeElement);
        e.preventDefault();
        if (idx === -1) {
          focusables[0].focus();
        } else {
          var next = (idx + (e.shiftKey ? -1 : 1) + focusables.length) % focusables.length;
          focusables[next].focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact / inquiry form
     ------------------------------------------------------------------------ */
  var inquiryForm = $('#inquiryForm');
  if (inquiryForm) {
    var formHead = $('.form-card__head', inquiryForm.parentNode);
    var formNotice = $('#formNotice');
    var formNoticeText = $('#formNoticeText');
    var formSuccess = $('#formSuccess');
    var successName = $('#successName');
    var resetBtn = $('#formReset');

    /* Event date cannot be in the past */
    var now = new Date();
    var todayISO = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
    var eventDate = $('#eventDate');
    if (eventDate) eventDate.min = todayISO;

    /* Pre-select from links such as contact.html?service=wedding or ?package=signature */
    try {
      var query = new URLSearchParams(window.location.search);
      var serviceParam = (query.get('service') || '').toLowerCase();
      var packageParam = (query.get('package') || '').toLowerCase();
      var serviceMap = {
        wedding: { value: 'wedding', label: 'a wedding or ruracio' },
        weddings: { value: 'wedding', label: 'a wedding or ruracio' },
        graduation: { value: 'graduation', label: 'a graduation or milestone party' },
        graduations: { value: 'graduation', label: 'a graduation or milestone party' },
        celebration: { value: 'celebration', label: 'a celebration or private party' },
        celebrations: { value: 'celebration', label: 'a celebration or private party' },
        corporate: { value: 'corporate', label: 'a corporate event or team building' },
        festival: { value: 'festival', label: 'a festival, concert or church event' },
        festivals: { value: 'festival', label: 'a festival, concert or church event' },
        floral: { value: 'floral', label: 'floral & décor styling' }
      };
      var packageMap = {
        intimate: 'the Garden Intimate package',
        signature: 'the Signature Garden Celebration package',
        full: 'the Full-Service & Festivals package'
      };
      var eventTypeField = $('#eventType');
      var messageField = $('#message');

      if (serviceParam && serviceMap[serviceParam]) {
        if (eventTypeField) eventTypeField.value = serviceMap[serviceParam].value;
        if (formNotice && formNoticeText) {
          formNoticeText.textContent = 'Great — we have started your inquiry for ' + serviceMap[serviceParam].label + '. Tell us a little more below.';
          formNotice.hidden = false;
        }
      }
      if (packageParam && packageMap[packageParam]) {
        if (messageField && !messageField.value) {
          messageField.value = "I'd love to hear more about " + packageMap[packageParam] + ".";
        }
        if (formNotice && formNoticeText) {
          formNoticeText.textContent = 'You are enquiring about ' + packageMap[packageParam] + '. We have added it to your message — feel free to add more detail.';
          formNotice.hidden = false;
        }
      }
    } catch (err) { /* older browsers: simply skip prefill */ }

    var validators = [
      {
        id: 'firstName',
        msg: 'Please tell us your first name.',
        test: function (value) { return value.trim().length >= 2; }
      },
      {
        id: 'email',
        msg: 'Please enter a valid email address so we can reply.',
        test: function (value) { return isValidEmail(value); }
      },
      {
        id: 'phone',
        optional: true,
        msg: 'Please enter a valid phone number (at least 7 digits).',
        test: function (value) {
          return value.replace(/[^\d]/g, '').length >= 7;
        }
      },
      {
        id: 'eventType',
        msg: 'Please choose the type of event.',
        test: function (value) { return value !== ''; }
      },
      {
        id: 'eventDate',
        optional: true,
        msg: 'Please choose today or a future date.',
        test: function (value) { return value >= todayISO; }
      },
      {
        id: 'guests',
        optional: true,
        msg: 'Please enter a whole number of 1 or more.',
        test: function (value) {
          var n = Number(value);
          return isFinite(n) && n >= 1 && Math.floor(n) === n;
        }
      },
      {
        id: 'message',
        msg: 'Please share a few details about your event (at least 10 characters).',
        test: function (value) { return value.trim().length >= 10; }
      },
      {
        id: 'consent',
        msg: 'Please confirm we may contact you about your inquiry.',
        test: function (value, el) { return el.checked; }
      }
    ];

    var validateField = function (config, silent) {
      var el = doc.getElementById(config.id);
      if (!el) return true;

      var isCheckbox = el.type === 'checkbox';
      var value = isCheckbox ? '' : el.value;
      var valid;

      if (config.optional && !isCheckbox && value.trim() === '') {
        valid = true;
      } else {
        valid = config.test(value, el);
      }

      var wrap = el.closest('.field');
      var errorEl = wrap ? $('.field__error', wrap) : null;

      if (wrap) wrap.classList.toggle('has-error', !valid);
      el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (errorEl) {
        if (!valid) errorEl.textContent = config.msg;
        else if (!silent) errorEl.textContent = '';
      }

      return valid;
    };

    validators.forEach(function (config) {
      var el = doc.getElementById(config.id);
      if (!el) return;

      var revalidate = function (silent) {
        var wrap = el.closest('.field');
        if (!wrap) return;
        if (wrap.classList.contains('has-error') || el.type === 'checkbox' || el.tagName === 'SELECT' || el.type === 'date') {
          validateField(config, silent);
        }
      };

      if (el.type === 'checkbox' || el.tagName === 'SELECT' || el.type === 'date') {
        el.addEventListener('change', function () { revalidate(false); });
      } else {
        el.addEventListener('blur', function () { validateField(config, false); });
        el.addEventListener('input', function () {
          var wrap = el.closest('.field');
          if (wrap && wrap.classList.contains('has-error')) validateField(config, false);
        });
      }
    });

    var submitBtn = $('button[type="submit"]', inquiryForm);
    var submitBtnHTML = submitBtn ? submitBtn.innerHTML : '';
    var formSending = false;

    var showFormNotice = function (message, isError) {
      if (!formNotice || !formNoticeText) return;
      formNotice.classList.toggle('form-notice--error', !!isError);
      formNoticeText.textContent = message;
      formNotice.hidden = false;
    };

    var resetSubmitBtn = function () {
      if (!submitBtn) return;
      submitBtn.disabled = false;
      submitBtn.innerHTML = submitBtnHTML;
    };

    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (formSending) return;

      var firstInvalid = null;
      validators.forEach(function (config) {
        var valid = validateField(config, false);
        if (!valid && !firstInvalid) firstInvalid = doc.getElementById(config.id);
      });

      if (firstInvalid) {
        firstInvalid.focus({ preventScroll: true });
        if (typeof firstInvalid.scrollIntoView === 'function') {
          firstInvalid.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      var formData = new FormData(inquiryForm);
      var payload = {};
      formData.forEach(function (value, key) {
        if (key === 'botcheck') return;
        payload[key] = key === 'consent' ? (value ? 'Yes' : 'No') : value;
      });

      formSending = true;
      if (formNotice) formNotice.hidden = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending inquiry\u2026';
      }

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok || !result.data || !result.data.success) {
            throw new Error((result.data && result.data.message) || 'Submission failed');
          }

          formSending = false;
          resetSubmitBtn();

          var firstName = ($('#firstName').value || '').trim();
          if (successName) successName.textContent = firstName;

          inquiryForm.hidden = true;
          if (formHead) formHead.hidden = true;
          if (formNotice) formNotice.hidden = true;

          if (formSuccess) {
            formSuccess.classList.add('is-visible');
            formSuccess.setAttribute('tabindex', '-1');
            formSuccess.focus({ preventScroll: true });
            if (typeof formSuccess.scrollIntoView === 'function') {
              formSuccess.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
            }
          }
        })
        .catch(function () {
          formSending = false;
          resetSubmitBtn();
          showFormNotice('Sorry, we could not send your inquiry just now. Please try again, or reach us directly on 0112838313 or at hello@labisagardens.co.ke.', true);
        });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        inquiryForm.reset();
        inquiryForm.hidden = false;
        if (formHead) formHead.hidden = false;
        if (formNotice) {
          formNotice.hidden = true;
          formNotice.classList.remove('form-notice--error');
        }
        if (formSuccess) formSuccess.classList.remove('is-visible');
        $$('.field.has-error', inquiryForm).forEach(function (field) {
          field.classList.remove('has-error');
          var err = $('.field__error', field);
          if (err) err.textContent = '';
        });
        $$('[aria-invalid]', inquiryForm).forEach(function (el) { el.setAttribute('aria-invalid', 'false'); });
        var first = $('#firstName');
        if (first) first.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Footer newsletter
     ------------------------------------------------------------------------ */
  var newsletterForm = $('#newsletterForm');
  if (newsletterForm) {
    var newsletterEmail = $('#newsletterEmail');
    var newsletterNote = $('#newsletterNote');

    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = (newsletterEmail.value || '').trim();
      if (!isValidEmail(value)) {
        newsletterEmail.setAttribute('aria-invalid', 'true');
        newsletterNote.textContent = 'Please enter a valid email address.';
        newsletterEmail.focus();
        return;
      }
      newsletterEmail.setAttribute('aria-invalid', 'false');
      newsletterNote.textContent = 'Thank you — you are on the list. Look out for our next garden note.';
      newsletterForm.reset();
    });

    newsletterEmail.addEventListener('input', function () {
      if (newsletterEmail.getAttribute('aria-invalid') === 'true' && newsletterEmail.value.trim() !== '') {
        newsletterEmail.setAttribute('aria-invalid', 'false');
        newsletterNote.textContent = '';
      }
    });
  }
})();
